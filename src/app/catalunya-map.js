/**
 * Catalunya Medieval 2015-2026 - Open Source Catalunya Map
 *
 * Author  : Enric Ballo
 * version : 13.1.2
 *
 */
import {stringToBoolean, choroplethClass, cssColour} from "./catalunya-map-config";



class CatMap {

    constructor(config, json) {
        this.config = config;
        this.debug = stringToBoolean(process.env.DEBUG)
        this.mappaths = json
        this.paper = new ScaleRaphael('map', this.config.mapWidth, this.config.mapHeight);
        this.winWidth = undefined;
        this.win = undefined;
        this.selected = undefined;
        this.ratio = undefined;
        this.mcat = {}; //Array of comarques
    }

    showValues() {
        if (this.debug) {
            console.log('ShowValues ...');
            console.log("Win Width: " + this.winWidth + " Map with: " + this.config.mapWidth + " Map Height: " + this.config.mapHeight + " Ratio: " + this.ratio);
            $('#debugInfo').html("Win Width: " + this.winWidth + " Map with: " + this.config.mapWidth + " Map Height: " + this.config.mapHeight + " Ratio: " + this.ratio);
        }
    }

    createArrayComarcas() {
        if (this.debug) {
            console.log('Create Array of Comarques');
        }
        for (const comarca in this.mappaths) {
            this.mcat[comarca] = this.paper.set()
        }
    }

    createLlistaComarquesText() {
        if (this.config.useListText) {
            if (this.debug) {
                console.log('Create list of Comarques');
            }

            let llistaComarques = [];
            for (let comarca in this.mappaths) {
                this.create_llistaComarques_array(comarca, llistaComarques);
            }

            // Skip entries whose name is missing or empty
            llistaComarques = llistaComarques.filter(c => c.name);

            // Order the list by name
            llistaComarques = llistaComarques.sort(function (a, b) {
                const na = a.name ?? '';
                const nb = b.name ?? '';
                return na.localeCompare(nb);
            });

            // Create the comarca list; the host page styles list-group and badge
            for (let comarca of llistaComarques) {
                this.create_list_group_item(comarca);
            }
        } else {
            if (this.debug) {
                console.log("Create list comarques is disabled")
            }
        }
    }

    create_list_group_item(comarca) {
        let total_span = ""

        if (comarca.total) {
            total_span = "<span class='badge'>" + comarca.total + "</span>"
        }

        $("<li class='list-group-item'>" +
            "<a href='" + comarca.url + "' class='list-group-item'>" + comarca.name + "" + total_span
            + "</a></li>").appendTo("ul.list");
    }

    create_llistaComarques_array(comarca, llistaComarques) {
        let total = null;
        if (this.mappaths[comarca].total) {
            total = this.mappaths[comarca].total
        }
        llistaComarques.push({
            name: this.mappaths[comarca].name,
            url: this.mappaths[comarca].url,
            total: total
        });
    }

    /**
     * The resting fill of a comarca: the plain one, or its choropleth colour
     * when the host turned that on and the comarca has buildings.
     */
    fillFor(comarca) {
        if (!this.config.choropleth) {
            return this.config.colorOut;
        }
        const totals = Object.values(this.mappaths).map(c => c.total || 0);
        const step = choroplethClass(this.mappaths[comarca].total, Math.max(0, ...totals), this.config.choroplethSteps);
        return step > 0 ? cssColour('--cm-choropleth-' + step, this.config.colorOut) : this.config.colorOut;
    }

    /**
     * Re-apply the comarca styling after the host page switches theme.
     *
     * The colours in the config are getters over CSS custom properties, but
     * Raphael writes them onto the SVG as presentation attributes, so shapes
     * drawn under the previous theme keep their old colours until something
     * paints them again. Hovering would do it one comarca at a time; this
     * does the whole map at once. Wired to a MutationObserver in
     * watchThemeChanges().
     */
    refreshTheme() {
        for (const comarca in this.mappaths) {
            const obj = this.mcat[comarca];
            if (!obj || obj.length < 3) {
                continue;
            }
            obj[0].attr(this.config.comarcaAttr);
            obj[0].attr({'fill': this.fillFor(comarca)});
            if (obj[0].comarcaName === this.selected) {
                // Keep the selected comarca highlighted rather than resetting it.
                obj[0].attr({'fill': this.config.colorIn});
                obj[1].attr(this.config.nomComcarcaAttr_in);
            } else {
                obj[1].attr(this.config.nomComcarcaAttr_out);
            }
            obj[2].attr(this.config.nomCapitalAttr);
        }
    }

    /**
     * Repaint whenever the host toggles data-theme on <html>. No-op where
     * there is no DOM (tests) or no MutationObserver.
     */
    watchThemeChanges() {
        if (typeof MutationObserver === 'undefined' || typeof document === 'undefined') {
            return;
        }
        new MutationObserver(() => this.refreshTheme())
            .observe(document.documentElement, {attributes: true, attributeFilter: ['data-theme']});
    }

    createMap() {

        if (this.debug) {
            console.log('CreateMap');
        }

        // This objects hack are needed because onHover function
        // this will be the obj itself
        let config = this.config;
        let self = this;
        let i = 0; // used to create a unique node id

        for (let comarca in this.mappaths) {
            let obj = this.createRaphaelObject(comarca, i);

            // Change the color of each comarca animation hover event
            obj.hover(function () { // hoverIn function
                let params = {
                    'fill': config.colorIn
                };
                this[0].animate(params, 100);
                this[1].attr(config.nomComcarcaAttr_in);
                this[2].show();
            }, function () { // hoverOut function
                let params = {
                    'fill': self.fillFor(this[0].comarcaKey)
                };
                //if it is not the selected comarca remove styles
                if (self.selected !== this[0].comarcaName) {
                    this[0].animate(params, 100);
                    this[1].attr(config.nomComcarcaAttr_out);
                    this[2].hide();

                } else {
                    //if it is the selected comarca on hover out - remove the capital
                    //this[2].hide();
                }
            }, obj, obj);

            if (config.useListText) {
                if (this.debug) {
                    console.log("useText is enabled");
                }

                for (let i = 0; i < 3; i++) {
                    // on click event
                    obj[i].click(function () {
                        self.selected = this.comarcaName;
                        self.remove_background();
                        self.onMapClick(this.comarcaName, this.capitalComarca, this.contentText, this.comarcaLink);
                    });

                    // touch event
                    obj[i].touchstart(function () {
                        self.selected = this.comarcaName;
                        self.remove_background();
                        self.onMapClick(this.comarcaName, this.capitalComarca, this.contentText, this.comarcaLink);
                    });
                }
            }

            i++;
        }

        if (this.config.responsive) {
            self.responsiveResize();
            self.win.resize(function () {
                self.responsiveResize();
            });
        } else {
            self.resizeMap();
        }
    }

    createRaphaelObject(comarca, i) {
        let obj = this.mcat[comarca];

        const path = this.paper.path(this.mappaths[comarca].path);
        path.attr(this.config.comarcaAttr)
        path.attr({'fill': this.fillFor(comarca)})

        // Raphael Object - object 0 (the map)
        obj.push(path);

        const bbox = path.getBBox();
        const {
            comarca_x,
            capital_x,
            comarca_y,
            capital_y
        } = this.get_comarca_and_capital_positions_label(comarca, bbox);

        // Object 1 and 2 (comarca name / capital comarca name)
        obj.push(this.paper.text(comarca_x, comarca_y, this.mappaths[comarca].name).attr(this.config.nomComcarcaAttr_out));
        obj.push(this.paper.text(capital_x, capital_y, this.mappaths[comarca].capital).attr(this.config.nomCapitalAttr));

        for (let i = 0; i < 3; i++) {
            // populate  all the values to all array objects to have it available
            obj[i].comarcaName = this.mappaths[comarca].name;
            obj[i].capitalComarca = this.mappaths[comarca].capital;
            obj[i].contentText = this.mappaths[comarca].info;
            obj[i].comarcaLink = this.mappaths[comarca].url;
            obj[i].comarcaKey = comarca;
        }

        obj[0].node.id = i;
        obj[0].toBack();

        obj[1].toFront();
        obj[2].toFront();

        //Initial status hidden
        obj[1].hide();
        obj[2].hide();

        return obj;
    }

    get_comarca_and_capital_positions_label(comarca, bbox) {
        let extra_x = 0;
        let extra_y = 0;
        if (this.mappaths[comarca].extra_x) {
            extra_x = this.mappaths[comarca].extra_x;
        }

        if (this.mappaths[comarca].extra_y) {
            extra_y = this.mappaths[comarca].extra_y;
        }

        const space_comarca = 15;
        const comarca_x = bbox.x + ((bbox.width + extra_x) / 2);
        const capital_x = comarca_x;

        const comarca_y = bbox.y + ((bbox.height + extra_y) / 2);
        const capital_y = comarca_y + space_comarca;
        return {comarca_x, capital_x, comarca_y, capital_y};
    }

    remove_background() {
        for (const comarca in this.mappaths) {
            let obj = this.mcat[comarca];
            if (obj[0].comarcaName !== this.selected) {
                let params = {
                    'fill': this.fillFor(comarca)
                };
                obj[0].animate(params, 100);
                obj[1].attr(this.config.nomComcarcaAttr_out);
                obj[2].hide();
            }
        }
    }

    onMapClick(comarcaName, capitalComarca, contentText, comarcaLink) {
        if (this.config.onClick) {
            if (this.debug) {
                console.log('onClick enabled');
            }
            this.on_click_enabled(comarcaLink);
        } else {
            if (this.debug) {
                console.log('onClick disabled');
            }
            this.on_click_disabled(comarcaLink, comarcaName, capitalComarca, contentText);
        }
    }

    on_click_disabled(comarcaLink, comarcaName, capitalComarca, contentText) {

        if (this.config.button) {
            if (this.debug) {
                console.log('Button functionality enabled');
            }
            $('#veure-contingut').show().click(function () {
                $(this).toggleClass("veure-clic");
                window.location = comarcaLink;
                return false;
            });

        } else {
            if (this.debug) {
                console.log('Button functionality disabled');
            }
        }
        $('#comarcaName').html('<h1>' + comarcaName + '</h1><h2>' + capitalComarca + '</h2>');
        $('#contentText').html(contentText);
    }

    on_click_enabled(comarcaLink) {
        if (this.config.newWindow) {
            if (this.debug) {
                console.log('newWindow enabled');
            }
            window.open(comarcaLink);
        } else {
            if (this.debug) {
                console.log('newWindow disabled');
            }
            window.location = comarcaLink;
        }
    }

    resizeMap() {
        if (this.debug) {
            console.log('ResizeMap');
        }
        let self = this;

        this.paper.changeSize(this.config.mapWidth, this.config.mapHeight, true, false);
        if (this.debug) {
            console.log('Resize map with : ' + this.config.mapWidth + ' height : ' + this.config.mapHeight);
        }

        $(".map").css({
            'width': this.config.mapWidth + 'px',
            'height': this.config.mapHeight + 'px'
        });

        $(".map-wrapper").css({
            'width':  this.config.mapWidth + this.config.textInitWidth + 'px',
            'height': (this.config.mapHeight + 100) + 'px'
        });

        //On mouse enter show comarca name
        $('#map').mouseenter(function () {
            self.showComarcaName();
        });

        //On mouse leave hide comarca name
        $('#map').mouseleave(function () {
            self.hideComarcaName();
        });
    }

    showComarcaName() {
        for (const comarca in this.mappaths) {
            let obj = this.mcat[comarca];
            obj[1].show();
        }
    }

    hideComarcaName() {
        for (const comarca in this.mappaths) {
            let obj = this.mcat[comarca];
            if (obj[1].comarcaName !== this.selected) {
                obj[1].hide();
            }
        }
    }

    recalcPositions() {
        for (const comarca in this.mappaths) {
            const obj = this.mcat[comarca];
            const bbox = obj[0].getBBox();
            if (bbox.width === 0 && bbox.height === 0) continue;
            const { comarca_x, capital_x, comarca_y, capital_y } =
                this.get_comarca_and_capital_positions_label(comarca, bbox);
            obj[1].attr({ x: comarca_x, y: comarca_y });
            obj[2].attr({ x: capital_x, y: capital_y });
        }
    }

    responsiveResize() {
        if (this.debug) {
            console.log('ResponsiveResize');
        }

        this.winWidth = this.win.width();

        if (this.winWidth >= 960) {
            if (this.debug) {
                console.log('WindowWith > 960');
            }
            this.hideListShowMap();
            this.config.mapWidth = this.config.mapInitWidth * 0.8;
            this.config.mapHeight = this.config.mapInitHeight * 0.8;
            this.paper.scaleAll(this.config.scale);
            this.resizeMap();
        } else if (this.winWidth < 960 && this.winWidth >= 768) {
            if (this.debug) {
                console.log('768 =< WindowWith < 960 ');
            }
            this.hideMapShowList();
        } else if (this.winWidth < 768 && this.winWidth >= 480) {
            if (this.debug) {
                console.log('480 =< WindowWith < 768 ');
            }
            this.hideMapShowList();
        } else if (this.winWidth < 480) {
            if (this.debug) {
                console.log('480 < WindowWith');
            }
            this.hideMapShowList();
        }
        this.showValues();
    }

    hideMapShowList() {
        $('.map-wrapper').hide();
        $('.llistaComarques').show();
    }

    hideListShowMap() {
        $('.llistaComarques').hide();
        $('.map-wrapper').show();
    }

    loadMapAndText() {

        this.paper.scaleAll(this.config.scale);
        this.ratio = this.config.mapWidth / this.config.mapHeight;
        this.win = $(window);
        this.winWidth = this.win.width();

        if (this.debug) {
            console.log('Calling loadMapAndText ...');
            console.log('Create map with : ' + this.config.mapWidth + ' height : ' + this.config.mapHeight);
            console.log('Scale map : ' + this.config.scale);
            console.log('Ratio : ' + this.ratio);
            console.log('Window With : ' + this.winWidth);
        }

        this.createArrayComarcas();
        this.createMap();
        this.createLlistaComarquesText();

    }

}

export default CatMap;

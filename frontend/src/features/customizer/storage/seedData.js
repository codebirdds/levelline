
import { seedRef } from "./seedAssets.js";
import { DEFAULT_CANVAS } from "../engine/coordinateUtils.js";

const node = (id, name, image, x, y, width, height, zIndex, visible = true, fabric = "main", view = "front", extra = {}) => ({
  id, name, image, x, y, width, height, rotation: 0, visible, zIndex, locked: false, fabric, view,
  useVariants: false, imageVariants: [], ...extra,
});
const opt = (groupId, id, name, priceDelta = 0, updates = {}) => ({ id, groupId, name, priceDelta, updates });
const group = (id, name, defaultOptionId, options) => ({ id, name, defaultOptionId, options });

const SHIRT_FABRICS = [
  { id: "white-poplin", name: "White Poplin", color: "#ffffff", priceDelta: 0 },
  { id: "pink-oxford", name: "Pink Oxford", color: "#f2c4cf", texture: "seed:tex-oxford", tile: 0.7, priceDelta: 200 },
  { id: "sky-twill", name: "Sky Blue Twill", color: "#b9d3ec", texture: "seed:tex-twill", tile: 0.8, priceDelta: 150 },
  { id: "mint-linen", name: "Mint Linen", color: "#cfe6d8", texture: "seed:tex-linen", tile: 0.9, priceDelta: 300 },
  { id: "navy-twill", name: "Navy Twill", color: "#3b4a6b", texture: "seed:tex-twill", tile: 0.8, priceDelta: 250 },
];

export function shirtTemplate(productId, fabricId = "sky-twill") {
  const u = (k) => `/customizer/${k}`;
  return {
  "productId": "real-front-shirt",
  "canvas": {
    "width": 1000,
    "height": 1400
  },
  "baseImage": "",
  "fabrics": [
    {
      "id": "white-poplin",
      "name": "White Poplin",
      "color": "#ffffff",
      "priceDelta": 0
    },
    {
      "id": "pink-oxford",
      "name": "Pink Oxford",
      "color": "#f2c4cf",
      "texture": "seed:tex-oxford",
      "tile": 0.7,
      "priceDelta": 200
    },
    {
      "id": "sky-twill",
      "name": "Sky Blue Twill",
      "color": "#b9d3ec",
      "texture": "seed:tex-twill",
      "tile": 0.8,
      "priceDelta": 150
    },
    {
      "id": "mint-linen",
      "name": "Mint Linen",
      "color": "#cfe6d8",
      "texture": "seed:tex-linen",
      "tile": 0.9,
      "priceDelta": 300
    },
    {
      "id": "navy-twill",
      "name": "Navy Twill",
      "color": "#3b4a6b",
      "texture": "seed:tex-twill",
      "tile": 0.8,
      "priceDelta": 250
    }
  ],
  "defaultFabricId": "white-poplin",
  "sections": [
    {
      "id": "fabric",
      "title": "Fabric Color",
      "kind": "fabric",
      "views": [
        "front",
        "product"
      ]
    },
    {
      "id": "collar",
      "title": "Collar Style",
      "groupIds": [
        "collar-style"
      ],
      "views": [
        "front",
        "product"
      ]
    },
    {
      "id": "collar-fabric",
      "title": "Collar Fabric",
      "kind": "collar-fabric",
      "views": [
        "front",
        "product"
      ]
    },
    {
      "id": "pocket",
      "title": "Pocket Style",
      "groupIds": [
        "pocket-style"
      ],
      "views": [
        "front",
        "product"
      ]
    },
    {
      "id": "embroidery",
      "title": "Embroidery",
      "kind": "embroidery",
      "views": [
        "front",
        "product"
      ]
    }
  ],
  "nodes": [
    {
      "id": "model-base",
      "name": "Male Model",
      "image": "/customizer/model-base.png",
      "x": 74,
      "y": 50,
      "width": 849,
      "height": 1253,
      "rotation": 0,
      "visible": true,
      "zIndex": 0,
      "locked": true,
      "fabric": null,
      "view": "front",
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "body-front",
      "name": "Shirt Body",
      "image": "/customizer/body-front.png",
      "x": 68,
      "y": -13,
      "width": 856,
      "height": 1181,
      "rotation": 0,
      "visible": true,
      "zIndex": 1,
      "locked": true,
      "fabric": "main",
      "view": "front",
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "collar-front",
      "name": "Collar",
      "image": "/customizer/collar-point.png",
      "x": 384,
      "y": 227,
      "width": 215,
      "height": 118,
      "rotation": 0,
      "visible": true,
      "zIndex": 2,
      "locked": false,
      "fabric": "main",
      "view": "front",
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "pocket-front",
      "name": "Pocket",
      "image": "/customizer/pocket-point.png",
      "x": 340,
      "y": 520,
      "width": 160,
      "height": 190,
      "rotation": 0,
      "visible": false,
      "zIndex": 3,
      "locked": false,
      "pocketLayer": true,
      "fabric": "main",
      "view": "front",
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "body-product",
      "name": "Shirt Body (Flat)",
      "image": "/customizer/body-front.png",
      "x": 200,
      "y": 250,
      "width": 600,
      "height": 840,
      "rotation": 0,
      "visible": true,
      "zIndex": 0,
      "locked": false,
      "fabric": "main",
      "view": "product",
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "collar-product",
      "name": "Collar (Flat)",
      "image": "/customizer/collar-point.png",
      "x": 422,
      "y": 425,
      "width": 153,
      "height": 81,
      "rotation": 0,
      "visible": true,
      "zIndex": 1,
      "locked": false,
      "fabric": "main",
      "view": "product",
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "pocket-product",
      "name": "Pocket (Flat)",
      "image": "/customizer/pocket-point.png",
      "x": 393,
      "y": 627,
      "width": 110,
      "height": 131,
      "rotation": 0,
      "visible": false,
      "zIndex": 2,
      "locked": false,
      "pocketLayer": true,
      "fabric": "main",
      "view": "product",
      "useVariants": false,
      "imageVariants": []
    }
  ],
  "groups": [
    {
      "id": "collar-style",
      "name": "Collar Style",
      "defaultOptionId": "collar-point",
      "options": [
        {
          "id": "collar-point",
          "groupId": "collar-style",
          "name": "Point Collar",
          "priceDelta": 0,
          "updates": {
            "collar-product": {
              "type": "both",
              "image": "/customizer/collar-point.png",
              "geometry": {
                "x": 200,
                "y": 250,
                "width": 600,
                "height": 840
              }
            },
            "collar-front": {
              "type": "both",
              "image": "/customizer/collar-point.png",
              "geometry": {
                "x": 380,
                "y": 244,
                "width": 228,
                "height": 89
              }
            }
          },
          "lockedNodeIds": [
            "body-front"
          ]
        },
        {
          "id": "collar-spread",
          "groupId": "collar-style",
          "name": "Spread Collar",
          "priceDelta": 0,
          "updates": {
            "collar-product": {
              "type": "both",
              "image": "/customizer/collar-spread.png",
              "geometry": {
                "x": 200,
                "y": 250,
                "width": 600,
                "height": 840
              }
            },
            "body-front": {
              "type": "position",
              "geometry": {
                "y": -22
              }
            },
            "collar-front": {
              "type": "both",
              "image": "/customizer/collar-spread.png",
              "geometry": {
                "x": 422,
                "y": 176,
                "width": 146,
                "height": 218
              }
            }
          },
          "lockedNodeIds": [
            "body-front"
          ]
        },
        {
          "id": "collar-cutaway",
          "groupId": "collar-style",
          "name": "Cutaway Collar",
          "priceDelta": 0,
          "updates": {
            "collar-front": {
              "type": "both",
              "image": "/customizer/collar-cutaway.png",
              "geometry": {
                "x": 60,
                "y": -23,
                "width": 872,
                "height": 1212
              }
            },
            "collar-product": {
              "type": "both",
              "image": "/customizer/collar-cutaway.png",
              "geometry": {
                "x": 200,
                "y": 250,
                "width": 600,
                "height": 840
              }
            }
          }
        },
        {
          "id": "collar-buttondown",
          "groupId": "collar-style",
          "name": "Button Down",
          "priceDelta": 0,
          "updates": {
            "collar-front": {
              "type": "both",
              "image": "/customizer/collar-buttondown.png",
              "geometry": {
                "x": 60,
                "y": -23,
                "width": 872,
                "height": 1212
              }
            },
            "collar-product": {
              "type": "both",
              "image": "/customizer/collar-buttondown.png",
              "geometry": {
                "x": 200,
                "y": 250,
                "width": 600,
                "height": 840
              }
            }
          }
        },
        {
          "id": "collar-band",
          "groupId": "collar-style",
          "name": "Band Collar",
          "priceDelta": 0,
          "updates": {
            "collar-product": {
              "type": "both",
              "image": "/customizer/collar-band.png",
              "geometry": {
                "x": 200,
                "y": 250,
                "width": 600,
                "height": 840
              }
            },
            "collar-front": {
              "type": "both",
              "image": "/customizer/collar-band.png",
              "geometry": {
                "x": 59,
                "y": -28,
                "width": 872,
                "height": 1212
              }
            }
          }
        },
        {
          "id": "collar-club",
          "groupId": "collar-style",
          "name": "Club Collar",
          "priceDelta": 0,
          "updates": {
            "collar-product": {
              "type": "both",
              "image": "/customizer/collar-club.png",
              "geometry": {
                "x": 200,
                "y": 250,
                "width": 600,
                "height": 840
              }
            },
            "collar-front": {
              "type": "both",
              "image": "/customizer/collar-club.png",
              "geometry": {
                "x": 64,
                "y": -22,
                "width": 867,
                "height": 1212
              }
            }
          }
        },
        {
          "id": "collar-wing",
          "groupId": "collar-style",
          "name": "Wing Collar",
          "priceDelta": 0,
          "updates": {
            "collar-product": {
              "type": "both",
              "image": "/customizer/collar-wing.png",
              "geometry": {
                "x": 200,
                "y": 250,
                "width": 600,
                "height": 840
              }
            },
            "collar-front": {
              "type": "both",
              "image": "/customizer/collar-wing.png",
              "geometry": {
                "x": 61,
                "y": -22,
                "width": 868,
                "height": 1212
              }
            }
          }
        }
      ]
    },
    {
      "id": "pocket-style",
      "name": "Pocket Style",
      "defaultOptionId": "no-pocket",
      "options": [
        {
          "id": "no-pocket",
          "groupId": "pocket-style",
          "name": "No Pocket",
          "priceDelta": 0,
          "updates": {
            "pocket-front": {
              "type": "position",
              "visible": false
            },
            "pocket-product": {
              "type": "position",
              "visible": false
            }
          },
          "lockedNodeIds": [
            "collar-front",
            "body-product"
          ]
        },
        {
          "id": "pocket-point",
          "groupId": "pocket-style",
          "name": "Point Pocket",
          "priceDelta": 100,
          "updates": {
            "pocket-product": {
              "type": "both",
              "image": "/customizer/pocket-point.png",
              "visible": true
            },
            "collar-front": {
              "type": "position",
              "geometry": {
    "x": 75,
                "y": -41,
                "width": 867,
                "height": 1296
              }
            },
            "pocket-front": {
              "type": "both",
              "image": "/customizer/pocket-point.png",
              "geometry": {
                "x": 161,
                "y": 92,
                "width": 693,
                "height": 1035
              },
              "visible": true
            }
          },
          "lockedNodeIds": [
            "collar-front",
            "body-front"
          ]
        },
        {
          "id": "pocket-rounded",
          "groupId": "pocket-style",
          "name": "Rounded Pocket",
          "priceDelta": 150,
          "updates": {
            "pocket-product": {
              "type": "both",
              "image": "/customizer/pocket-rounded.png",
              "visible": true
            },
            "pocket-front": {
              "type": "both",
              "image": "/customizer/pocket-rounded.png",
              "geometry": {
                "x": 154,
                "y": 59,
                "width": 700,
                "height": 1141
              },
              "visible": true
            }
          }
        },
        {
          "id": "pocket-square",
          "groupId": "pocket-style",
          "name": "Square Pocket",
          "priceDelta": 100,
          "updates": {
            "pocket-product": {
              "type": "both",
              "image": "/customizer/pocket-square.png",
              "visible": true
            },
            "pocket-front": {
              "type": "both",
              "image": "/customizer/pocket-square.png",
              "geometry": {
                "x": 148,
                "y": 98,
                "width": 714,
                "height": 1020
              },
              "visible": true
            }
          }
        }
      ]
    }
  ],
  "rules": [],
  "embroidery": {
    "price": 5,
    "maxLength": 15,
    "requiresGroup": "pocket-style",
    "hideForOptionIds": [
      "no-pocket"
    ],
    "targetNodeIds": [
      "pocket-front",
      "pocket-product"
    ],
    "fonts": [
      {
        "id": "script",
        "name": "Script",
        "family": "'Brush Script MT','Lucida Handwriting',cursive",
        "style": "italic",
        "weight": 700
      },
      {
        "id": "serif-italic",
        "name": "Serif",
        "family": "'Georgia','Times New Roman',serif",
        "style": "italic",
        "weight": 400
      },
      {
        "id": "serif-bold",
        "name": "Block",
        "family": "'Georgia','Times New Roman',serif",
        "style": "normal",
        "weight": 700
      },
      {
        "id": "sans-bold",
        "name": "Modern",
        "family": "'Helvetica',Arial,sans-serif",
        "style": "normal",
        "weight": 700
      }
    ],
    "threadColors": [
      {
        "id": "ivory",
        "name": "Ivory",
        "color": "#f5efe1"
      },
      {
        "id": "sand",
        "name": "Sand",
        "color": "#d9c9a3"
      },
      {
        "id": "gold",
        "name": "Gold",
        "color": "#c8a34a"
      },
      {
        "id": "rust",
        "name": "Rust",
        "color": "#a55c3d"
      },
      {
        "id": "brick",
        "name": "Brick",
        "color": "#a03a3a"
      },
      {
        "id": "rose",
        "name": "Rose",
        "color": "#c8879b"
      },
      {
        "id": "plum",
        "name": "Plum",
        "color": "#6b3d6b"
      },
      {
        "id": "espresso",
        "name": "Espresso",
        "color": "#4a2e20"
      },
      {
        "id": "charcoal",
        "name": "Charcoal",
        "color": "#3a3a3a"
      },
      {
        "id": "sage",
        "name": "Sage",
        "color": "#96a689"
      },
      {
        "id": "stone",
        "name": "Stone",
        "color": "#b5b0a2"
      },
      {
        "id": "steel",
        "name": "Steel",
        "color": "#7a8794"
      },
      {
        "id": "navy",
        "name": "Navy",
        "color": "#2b3a52"
      },
      {
        "id": "black",
        "name": "Black",
        "color": "#161616"
      },
      {
        "id": "silver",
        "name": "Silver",
        "color": "#c8c8c8"
      }
    ]
  }
}
}

// Real Front View Shirt Template
export function realFrontShirtTemplate(productId, fabricId = "white-poplin") {
  const u = (k) => `/customizer/${k}`;
  const collarGeo = { x: 60, y: -23, width: 872, height: 1212 };
  const collarProductGeo = { x: 200, y: 250, width: 600, height: 840 };

return {
  "productId": "real-front-shirt",
  "canvas": {
    "width": 1000,
    "height": 1400
  },
  "baseImage": "",
  "fabrics": [
    {
      "id": "white-poplin",
      "name": "White Poplin",
      "color": "#ffffff",
      "priceDelta": 0
    },
    {
      "id": "pink-oxford",
      "name": "Pink Oxford",
      "color": "#f2c4cf",
      "texture": "seed:tex-oxford",
      "tile": 0.7,
      "priceDelta": 200
    },
    {
      "id": "sky-twill",
      "name": "Sky Blue Twill",
      "color": "#b9d3ec",
      "texture": "seed:tex-twill",
      "tile": 0.8,
      "priceDelta": 150
    },
    {
      "id": "mint-linen",
      "name": "Mint Linen",
      "color": "#cfe6d8",
      "texture": "seed:tex-linen",
      "tile": 0.9,
      "priceDelta": 300
    },
    {
      "id": "navy-twill",
      "name": "Navy Twill",
      "color": "#3b4a6b",
      "texture": "seed:tex-twill",
      "tile": 0.8,
      "priceDelta": 250
    }
  ],
  "defaultFabricId": "white-poplin",
  "sections": [
    {
      "id": "fabric",
      "title": "Fabric Color",
      "kind": "fabric",
      "views": [
        "front",
        "product"
      ]
    },
    {
      "id": "collar",
      "title": "Collar Style",
      "groupIds": [
        "collar-style"
      ],
      "views": [
        "front",
        "product"
      ]
    },
    {
      "id": "collar-fabric",
      "title": "Collar Fabric",
      "kind": "collar-fabric",
      "views": [
        "front",
        "product"
      ]
    },
    {
      "id": "pocket",
      "title": "Pocket Style",
      "groupIds": [
        "pocket-style"
      ],
      "views": [
        "front",
        "product"
      ]
    },
    {
      "id": "embroidery",
      "title": "Embroidery",
      "kind": "embroidery",
      "views": [
        "front",
        "product"
      ]
    }
  ],
  "nodes": [
    {
      "id": "model-base",
      "name": "Male Model",
      "image": "/customizer/model-base.png",
      "x": 74,
      "y": 50,
      "width": 849,
      "height": 1253,
      "rotation": 0,
      "visible": true,
      "zIndex": 0,
      "locked": true,
      "fabric": null,
      "view": "front",
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "body-front",
      "name": "Shirt Body",
      "image": "/customizer/body-front.png",
      "x": 66,
      "y": -15,
      "width": 861,
      "height": 1200,
      "rotation": 0,
      "visible": true,
      "zIndex": 1,
      "locked": false,
      "fabric": "main",
      "view": "front",
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "collar-front",
      "name": "Collar",
      "image": "/customizer/collar-point.png",
      "x": 382,
      "y": 239,
      "width": 220,
      "height": 99,
      "rotation": 0,
      "visible": true,
      "zIndex": 2,
      "locked": false,
      "fabric": "main",
      "view": "front",
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "pocket-front",
      "name": "Pocket",
      "image": "/customizer/pocket-point.png",
      "x": 194,
      "y": 92,
      "width": 642,
      "height": 1053,
      "rotation": 0,
      "visible": false,
      "zIndex": 3,
      "locked": false,
      "pocketLayer": true,
      "fabric": "main",
      "view": "front",
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "body-product",
      "name": "Shirt Body (Flat)",
      "image": "/customizer/body-front.png",
      "x": 200,
      "y": 250,
      "width": 600,
      "height": 840,
      "rotation": 0,
      "visible": true,
      "zIndex": 0,
      "locked": false,
      "fabric": "main",
      "view": "product",
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "collar-product",
      "name": "Collar (Flat)",
      "image": "/customizer/collar-point.png",
      "x": 422,
      "y": 425,
      "width": 153,
      "height": 81,
      "rotation": 0,
      "visible": true,
      "zIndex": 1,
      "locked": false,
      "fabric": "main",
      "view": "product",
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "pocket-product",
      "name": "Pocket (Flat)",
      "image": "/customizer/pocket-point.png",
      "x": 393,
      "y": 627,
      "width": 110,
      "height": 131,
      "rotation": 0,
      "visible": false,
      "zIndex": 2,
      "locked": false,
      "pocketLayer": true,
      "fabric": "main",
      "view": "product",
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "shirt-pants-front",
      "name": "Front View Trousers",
      "image": "/customizer/pant-front1.png",
      "x": 332,
      "y": 584,
      "width": 329,
      "height": 629,
      "rotation": 0,
      "visible": true,
      "zIndex": 0,
      "locked": false,
      "fabric": "main",
      "view": "front",
      "useFabricTexture": true,
      "useVariants": false,
      "imageVariants": []
    }
  ],
  "groups": [
    {
      "id": "collar-style",
      "name": "Collar Style",
      "defaultOptionId": "collar-point",
      "options": [
        {
          "id": "collar-point",
          "groupId": "collar-style",
          "name": "Large",
          "priceDelta": 0,
          "updates": {
            "collar-product": {
              "type": "both",
              "image": "/customizer/collar-point.png",
              "geometry": {
                "x": 421,
                "y": 435,
                "width": 158,
                "height": 62
              }
            },
            "body-front": {
              "type": "position",
              "geometry": {
                "height": 1195
              }
            },
            "collar-front": {
              "type": "both",
              "image": "/customizer/collar-point.png",
              "geometry": {
                "y": 244,
                "width": 223,
                "height": 97
              }
            }
          }
        },
        {
          "id": "collar-cutaway",
          "groupId": "collar-style",
          "name": "Spread",
          "priceDelta": 0,
          "updates": {
            "collar-product": {
              "type": "both",
              "image": "/customizer/collar-cutaway.png",
              "geometry": {
                "x": 200,
                "y": 250,
                "width": 600,
                "height": 840
              }
            },
            "body-front": {
              "type": "position",
              "geometry": {
                "y": -16
              }
            },
            "collar-front": {
              "type": "both",
              "image": "/customizer/collar-cutaway.png",
              "geometry": {
                "x": 45,
                "y": 16,
                "width": 908,
                "height": 1086
              }
            }
          },
          "lockedNodeIds": [
            "body-front"
          ]
        },
        {
          "id": "collar-buttondown",
          "groupId": "collar-style",
          "name": "Cutaway",
          "priceDelta": 0,
          "updates": {
            "collar-product": {
              "type": "both",
              "image": "/customizer/collar-buttondown.png",
              "geometry": {
                "x": 200,
                "y": 250,
                "width": 600,
                "height": 840
              }
            },
            "collar-front": {
              "type": "both",
              "image": "/customizer/collar-buttondown.png",
              "geometry": {
                "x": 53,
                "y": -15,
                "width": 892,
                "height": 1221
              }
            }
          }
        },
        {
          "id": "collar-band",
          "groupId": "collar-style",
          "name": "Classic",
          "priceDelta": 0,
          "updates": {
            "collar-product": {
              "type": "both",
              "image": "/customizer/collar-band.png",
              "geometry": {
                "x": 200,
                "y": 250,
                "width": 600,
                "height": 840
              }
            },
            "collar-front": {
              "type": "both",
              "image": "/customizer/collar-band.png",
              "geometry": {
                "x": 75,
                "y": -18,
                "width": 846,
                "height": 1213
              }
            }
          },
          "lockedNodeIds": []
        },
        {
          "id": "collar-club",
          "groupId": "collar-style",
          "name": "Club Collar",
          "priceDelta": 0,
          "updates": {
            "collar-product": {
              "type": "both",
              "image": "/customizer/collar-club.png",
              "geometry": {
                "x": 200,
                "y": 250,
                "width": 600,
                "height": 840
              }
            },
            "collar-front": {
              "type": "both",
              "image": "/customizer/collar-club.png",
              "geometry": {
                "x": 54,
                "y": -31,
                "width": 889,
                "height": 1258
              }
            }
          }
        },
        {
          "id": "collar-wing",
          "groupId": "collar-style",
          "name": "Mandarin",
          "priceDelta": 0,
          "updates": {
            "collar-product": {
              "type": "both",
              "image": "/customizer/collar-wing.png",
              "geometry": {
                "x": 200,
                "y": 250,
                "width": 600,
                "height": 840
              }
            },
            "collar-front": {
              "type": "both",
              "image": "/customizer/collar-wing.png",
              "geometry": {
                "x": 61,
                "y": -17,
                "width": 872,
                "height": 1212
              }
            }
          }
        },
        {
          "id": "buttondown-collar",
          "groupId": "collar-style",
          "name": "Buttondown Collar",
          "priceDelta": 0,
          "updates": {
            "collar-product": {
              "type": "both",
              "image": "/customizer/buttondown-collar.png",
              "geometry": {
                "x": 200,
                "y": 250,
                "width": 600,
                "height": 840
              }
            },
            "collar-front": {
              "type": "both",
              "image": "/customizer/buttondown-collar.png",
              "geometry": {
                "x": 54,
                "y": -22,
                "width": 890,
                "height": 1221
              }
            }
          }
        },
        {
          "id": "shallow-collar",
          "groupId": "collar-style",
          "name": "Shallow Collar",
          "priceDelta": 0,
          "updates": {
            "collar-product": {
              "type": "both",
              "image": "/customizer/shallow-collar.png",
              "geometry": {
                "x": 200,
                "y": 250,
                "width": 600,
                "height": 840
              }
            },
            "collar-front": {
              "type": "both",
              "image": "/customizer/shallow-collar.png",
              "geometry": {
                "x": 66,
                "y": -15,
                "width": 861,
                "height": 1200
              }
            }
          }
        }
      ]
    },
    {
      "id": "pocket-style",
      "name": "Pocket Style",
      "defaultOptionId": "no-pocket",
      "options": [
        {
          "id": "no-pocket",
          "groupId": "pocket-style",
          "name": "No Pocket",
          "priceDelta": 0,
          "updates": {
            "pocket-front": {
              "type": "position",
              "visible": false
            },
            "pocket-product": {
              "type": "position",
              "visible": false
            }
          },
          "lockedNodeIds": []
        },
        {
          "id": "pocket-point",
          "groupId": "pocket-style",
          "name": "Standard",
          "priceDelta": 100,
          "updates": {
            "pocket-product": {
              "type": "both",
              "image": "/customizer/pocket-point.png",
              "visible": true
            },
            "pocket-front": {
              "type": "both",
              "image": "/customizer/pocket-point.png",
              "visible": true
            }
          },
          "lockedNodeIds": [],
          "pocketLayouts": {
            "collar-style:collar-point": {
              "pocket-front": {
                "type": "position",
                "geometry": {
                  "x": 225,
                  "y": 134,
                  "width": 577,
                  "height": 906
                }
              },
              "body-front": {
                "type": "position",
                "geometry": {
                  "x": 65,
                  "y": -24
                }
              },
              "pocket-product": {
                "type": "position",
                "geometry": {
                  "x": 311,
                  "y": 361,
                  "width": 402,
                  "height": 634
                }
              }
            },
            "collar-style:collar-spread": {
              "pocket-front": {
                "type": "position",
                "geometry": {
                  "x": 225,
                  "y": 134,
                  "width": 577,
                  "height": 906
                }
              },
              "body-front": {
                "type": "position",
                "geometry": {
                  "x": 65,
                  "y": -24
                }
              }
            },
            "collar-style:collar-cutaway": {
              "pocket-front": {
                "type": "position",
                "geometry": {
                  "x": 225,
                  "y": 134,
                  "width": 577,
                  "height": 906
                }
              },
              "body-front": {
                "type": "position",
                "geometry": {
                  "x": 65,
                  "y": -24
                }
              },
              "pocket-product": {
                "type": "position",
                "geometry": {
                  "x": 311,
                  "y": 361,
                  "width": 402,
                  "height": 634
                }
              }
            },
            "collar-style:collar-buttondown": {
              "pocket-front": {
                "type": "position",
                "geometry": {
                  "x": 225,
                  "y": 134,
                  "width": 577,
                  "height": 906
                }
              },
              "body-front": {
                "type": "position",
                "geometry": {
                  "x": 65,
                  "y": -24
                }
              },
              "pocket-product": {
                "type": "position",
                "geometry": {
                  "x": 311,
                  "y": 361,
                  "width": 402,
                  "height": 634
                }
              }
            },
            "collar-style:collar-band": {
              "pocket-front": {
                "type": "position",
                "geometry": {
                  "x": 225,
                  "y": 134,
                  "width": 577,
                  "height": 906
                }
              },
              "body-front": {
                "type": "position",
                "geometry": {
                  "x": 65,
                  "y": -24
                }
              },
              "pocket-product": {
                "type": "position",
                "geometry": {
                  "x": 311,
                  "y": 361,
                  "width": 402,
                  "height": 634
                }
              }
            },
            "collar-style:collar-club": {
              "pocket-front": {
                "type": "position",
                "geometry": {
                  "x": 225,
                  "y": 134,
                  "width": 577,
                  "height": 906
                }
              },
              "body-front": {
                "type": "position",
                "geometry": {
                  "x": 65,
                  "y": -24
                }
              },
              "pocket-product": {
                "type": "position",
                "geometry": {
                  "x": 311,
                  "y": 361,
                  "width": 402,
                  "height": 634
                }
              }
            },
            "collar-style:collar-wing": {
              "pocket-front": {
                "type": "position",
                "geometry": {
                  "x": 225,
                  "y": 134,
                  "width": 577,
                  "height": 906
                }
              },
              "body-front": {
                "type": "position",
                "geometry": {
                  "x": 65,
                  "y": -24
                }
              },
              "pocket-product": {
                "type": "position",
                "geometry": {
                  "x": 311,
                  "y": 361,
                  "width": 402,
                  "height": 634
                }
              }
            },
            "collar-style:buttondown-collar": {
              "pocket-front": {
                "type": "position",
                "geometry": {
                  "x": 199,
                  "y": 73
                }
              }
            }
          }
        },
        {
          "id": "pocket-rounded",
          "groupId": "pocket-style",
          "name": "Rounded Pocket",
          "priceDelta": 150,
          "updates": {
            "pocket-product": {
              "type": "both",
              "image": "/customizer/pocket-rounded.png",
              "visible": true
            },
            "pocket-front": {
              "type": "both",
              "image": "/customizer/pocket-rounded.png",
              "visible": true
            }
          },
          "lockedNodeIds": [],
          "pocketLayouts": {
            "collar-style:collar-point": {
              "pocket-front": {
                "type": "position",
                "geometry": {
                  "x": 208,
                  "y": 107,
                  "width": 606,
                  "height": 990
                }
              },
              "pocket-product": {
                "type": "position",
                "geometry": {
                  "x": 299,
                  "y": 335,
                  "width": 422,
                  "height": 693
                }
              }
            },
            "collar-style:collar-spread": {
              "pocket-front": {
                "type": "position",
                "geometry": {
                  "x": 208,
                  "y": 107,
                  "width": 606,
                  "height": 990
                }
              }
            },
            "collar-style:collar-cutaway": {
              "pocket-front": {
                "type": "position",
                "geometry": {
                  "x": 208,
                  "y": 107,
                  "width": 606,
                  "height": 990
                }
              },
              "pocket-product": {
                "type": "position",
                "geometry": {
                  "x": 299,
                  "y": 335,
                  "width": 422,
                  "height": 693
                }
              }
            },
            "collar-style:collar-buttondown": {
              "pocket-front": {
                "type": "position",
                "geometry": {
                  "x": 208,
                  "y": 107,
                  "width": 606,
                  "height": 990
                }
              },
              "pocket-product": {
                "type": "position",
                "geometry": {
                  "x": 299,
                  "y": 335,
                  "width": 422,
                  "height": 693
                }
              }
            },
            "collar-style:collar-band": {
              "pocket-front": {
                "type": "position",
                "geometry": {
                  "x": 208,
                  "y": 107,
                  "width": 606,
                  "height": 990
                }
              },
              "pocket-product": {
                "type": "position",
                "geometry": {
                  "x": 299,
                  "y": 335,
                  "width": 422,
                  "height": 693
                }
              }
            },
            "collar-style:collar-club": {
              "pocket-front": {
                "type": "position",
                "geometry": {
                  "x": 208,
                  "y": 107,
                  "width": 606,
                  "height": 990
                }
              },
              "pocket-product": {
                "type": "position",
                "geometry": {
                  "x": 299,
                  "y": 335,
                  "width": 422,
                  "height": 693
                }
              }
            },
            "collar-style:collar-wing": {
              "pocket-front": {
                "type": "position",
                "geometry": {
                  "x": 208,
                  "y": 107,
                  "width": 606,
                  "height": 990
                }
              },
              "pocket-product": {
                "type": "position",
                "geometry": {
                  "x": 299,
                  "y": 335,
                  "width": 422,
                  "height": 693
                }
              }
            },
            "collar-style:buttondown-collar": {
              "pocket-front": {
                "type": "position",
                "geometry": {
                  "x": 198,
                  "y": 77
                }
              }
            }
          }
        },
        {
          "id": "pocket-square",
          "groupId": "pocket-style",
          "name": "Straight",
          "priceDelta": 100,
          "updates": {
            "pocket-product": {
              "type": "both",
              "image": "/customizer/pocket-square.png",
              "visible": true
            },
            "pocket-front": {
              "type": "both",
              "image": "/customizer/pocket-square.png",
              "visible": true
            }
          },
          "lockedNodeIds": [],
          "pocketLayouts": {
            "collar-style:collar-point": {
              "pocket-front": {
                "type": "position",
                "geometry": {
                  "x": 185,
                  "y": 120,
                  "width": 642,
                  "height": 967
                }
              },
              "pocket-product": {
                "type": "position",
                "geometry": {
                  "x": 283,
                  "y": 345,
                  "width": 447,
                  "height": 677
                }
              }
            },
            "collar-style:collar-spread": {
              "pocket-front": {
                "type": "position",
                "geometry": {
                  "x": 185,
                  "y": 120,
                  "width": 642,
                  "height": 967
                }
              }
            },
            "collar-style:collar-cutaway": {
              "pocket-front": {
                "type": "position",
                "geometry": {
                  "x": 185,
                  "y": 120,
                  "width": 642,
                  "height": 967
                }
              },
              "pocket-product": {
                "type": "position",
                "geometry": {
                  "x": 283,
                  "y": 345,
                  "width": 447,
                  "height": 677
                }
              }
            },
            "collar-style:collar-buttondown": {
              "pocket-front": {
                "type": "position",
                "geometry": {
                  "x": 185,
                  "y": 120,
                  "width": 642,
                  "height": 967
                }
              },
              "pocket-product": {
                "type": "position",
                "geometry": {
                  "x": 283,
                  "y": 345,
                  "width": 447,
                  "height": 677
                }
              }
            },
            "collar-style:collar-band": {
              "pocket-front": {
                "type": "position",
                "geometry": {
                  "x": 185,
                  "y": 120,
                  "width": 642,
                  "height": 967
                }
              },
              "pocket-product": {
                "type": "position",
                "geometry": {
                  "x": 283,
                  "y": 345,
                  "width": 447,
                  "height": 677
                }
              }
            },
            "collar-style:collar-club": {
              "pocket-front": {
                "type": "position",
                "geometry": {
                  "x": 185,
                  "y": 120,
                  "width": 642,
                  "height": 967
                }
              },
              "pocket-product": {
                "type": "position",
                "geometry": {
                  "x": 283,
                  "y": 345,
                  "width": 447,
                  "height": 677
                }
              }
            },
            "collar-style:collar-wing": {
              "pocket-front": {
                "type": "position",
                "geometry": {
                  "x": 185,
                  "y": 120,
                  "width": 642,
                  "height": 967
                }
              },
              "pocket-product": {
                "type": "position",
                "geometry": {
                  "x": 283,
                  "y": 345,
                  "width": 447,
                  "height": 677
                }
              }
            },
            "collar-style:buttondown-collar": {
              "pocket-front": {
                "type": "position",
                "geometry": {
                  "x": 199,
                  "y": 72
                }
              }
            }
          }
        }
      ]
    }
  ],
  "rules": [],
  "embroidery": {
    "price": 5,
    "maxLength": 15,
    "requiresGroup": "pocket-style",
    "hideForOptionIds": [
      "no-pocket"
    ],
    "targetNodeIds": [
      "pocket-front",
      "pocket-product"
    ],
    "fonts": [
      {
        "id": "script",
        "name": "Script",
        "family": "'Brush Script MT','Lucida Handwriting',cursive",
        "style": "italic",
        "weight": 700
      },
      {
        "id": "serif-italic",
        "name": "Serif",
        "family": "'Georgia','Times New Roman',serif",
        "style": "italic",
        "weight": 400
      },
      {
        "id": "serif-bold",
        "name": "Block",
        "family": "'Georgia','Times New Roman',serif",
        "style": "normal",
        "weight": 700
      },
      {
        "id": "sans-bold",
        "name": "Modern",
        "family": "'Helvetica',Arial,sans-serif",
        "style": "normal",
        "weight": 700
      }
    ],
    "threadColors": [
      {
        "id": "ivory",
        "name": "Ivory",
        "color": "#f5efe1"
      },
      {
        "id": "sand",
        "name": "Sand",
        "color": "#d9c9a3"
      },
      {
        "id": "gold",
        "name": "Gold",
        "color": "#c8a34a"
      },
      {
        "id": "rust",
        "name": "Rust",
        "color": "#a55c3d"
      },
      {
        "id": "brick",
        "name": "Brick",
        "color": "#a03a3a"
      },
      {
        "id": "rose",
        "name": "Rose",
        "color": "#c8879b"
      },
      {
        "id": "plum",
        "name": "Plum",
        "color": "#6b3d6b"
      },
      {
        "id": "espresso",
        "name": "Espresso",
        "color": "#4a2e20"
      },
      {
        "id": "charcoal",
        "name": "Charcoal",
        "color": "#3a3a3a"
      },
      {
        "id": "sage",
        "name": "Sage",
        "color": "#96a689"
      },
      {
        "id": "stone",
        "name": "Stone",
        "color": "#b5b0a2"
      },
      {
        "id": "steel",
        "name": "Steel",
        "color": "#7a8794"
      },
      {
        "id": "navy",
        "name": "Navy",
        "color": "#2b3a52"
      },
      {
        "id": "black",
        "name": "Black",
        "color": "#161616"
      },
      {
        "id": "silver",
        "name": "Silver",
        "color": "#c8c8c8"
      }
    ]
  },
  "shirtPantsOverlayMigration": "suit-front-pants-v1"
}
}

export function jacketImageTestTemplate(productId) {
  const u = (k) => `/customizer/${k}`;
  return {
    productId, canvas: { ...DEFAULT_CANVAS }, baseImage: "",
    fabrics: [], defaultFabricId: null, sections: [],
    nodes: [
      node("model-base", "Fixed Model", u("model-base.png"), 0, 0, 1000, 1400, 0, true, null, "front"),
      node("jacket-body", "Jacket Body", u("jacket-body.png"), 0, 0, 1000, 1400, 1, true, null, "front"),
    ],
    groups: [], rules: [],
  };
}

export function trouserTemplate(productId, fabricId = "charcoal") {
  const r = (k) => seedRef(k, "ffffff");
  return ensureTrouserPaintView({
    productId, canvas: { ...DEFAULT_CANVAS }, baseImage: r("leg"),
    fabrics: [
      { id: "charcoal", name: "Charcoal Wool", color: "#4a4e57", texture: "seed:tex-twill", tile: 0.8, priceDelta: 0 },
      { id: "navy", name: "Navy Wool", color: "#2f3b57", texture: "seed:tex-twill", tile: 0.8, priceDelta: 200 },
      { id: "stone", name: "Stone Cotton", color: "#cfc8b8", texture: "seed:tex-oxford", tile: 0.7, priceDelta: 100 },
    ],
    defaultFabricId: fabricId,
    sections: [
      { id: "fabric", title: "Fabric", kind: "fabric" },
      { id: "fit", title: "Fit", groupIds: ["fit"] },
      { id: "pleats", title: "Pleats", groupIds: ["pleats-style"] },
      { id: "hem", title: "Hem", groupIds: ["hem-style"] },
    ],
    nodes: [
      node("left-leg", "Left Leg", r("leg"), 260, 250, 230, 1050, 1, true, "main", "front"),
      node("right-leg", "Right Leg", r("leg"), 510, 250, 230, 1050, 1, true, "main", "front"),
      node("left-hem", "Left Hem", r("hem"), 263, 1240, 224, 60, 2, false, "main", "front"),
      node("right-hem", "Right Hem", r("hem"), 513, 1240, 224, 60, 2, false, "main", "front"),
      node("waistband", "Waistband", r("waistband"), 260, 180, 480, 80, 3, true, "main", "front"),
      node("pleats", "Pleats", r("pleats-single"), 300, 270, 80, 140, 4, false, null, "front"),
      node("product-leg", "Flat Leg", r("leg"), 260, 250, 230, 1050, 1, true, "main", "product"),
    ],
    groups: [
      group("fit", "Fit", "slim-fit", [
        opt("fit", "slim-fit", "Slim Fit"),
        opt("fit", "regular-fit", "Regular Fit", 0, {
          "left-leg": { type: "position", geometry: { x: 240, width: 255 } },
          "right-leg": { type: "position", geometry: { x: 505, width: 255 } },
          waistband: { type: "position", geometry: { x: 240, width: 520 } },
        }),
      ]),
      group("pleats-style", "Pleats", "flat-front", [
        opt("pleats-style", "flat-front", "Flat Front"),
        opt("pleats-style", "single-pleat", "Single Pleat", 150, { pleats: { type: "position", visible: true } }),
        opt("pleats-style", "double-pleat", "Double Pleat", 250, { pleats: { type: "both", image: r("pleats-double"), geometry: { width: 130 }, visible: true } }),
      ]),
      group("hem-style", "Hem", "plain-hem", [
        opt("hem-style", "plain-hem", "Plain Hem"),
        opt("hem-style", "cuffed-hem", "Cuffed Hem", 200, { "left-hem": { type: "position", visible: true }, "right-hem": { type: "position", visible: true } }),
      ]),
    ],
    rules: [],
  });
}

export const blankTemplate = (productId) => ({
  productId, canvas: { ...DEFAULT_CANVAS }, baseImage: "", nodes: [], groups: [], rules: [], fabrics: [], defaultFabricId: null, sections: [],
});

const SUIT_WAISTCOAT_NODES = [
  { id: "waistcoat-model-base", name: "Waistcoat Model", image: "/customizer/model-base.png", x: 23, y: 8, width: 965, height: 1431, rotation: 0, visible: true, zIndex: 0, locked: true, fabric: null, view: "waistcoat", useVariants: false, imageVariants: [] },
  { id: "waistcoat-shirt-base", name: "Waistcoat Shirt Base", image: "/customizer/shirt-base.png", x: 388, y: 215, width: 229, height: 316, rotation: 0, visible: true, zIndex: 1, locked: true, fabric: null, view: "waistcoat", useVariants: false, imageVariants: [] },
  { id: "waistcoat-single", name: "Single Breasted Waistcoat", image: "/customizer/waist-coat-single-bursted.png", x: 320, y: 225, width: 360, height: 620, crop: { type: "rect", x: 35.1, y: 12.6, w: 28.2, h: 34.3, feather: 0 }, rotation: 0, visible: false, zIndex: 2, locked: false, fabric: "main", view: "waistcoat", useVariants: false, imageVariants: [] },
  { id: "waistcoat-double", name: "Double Breasted Waistcoat", image: "/customizer/waist-coat-doouble-brusted.png", x: 320, y: 225, width: 360, height: 620, crop: { type: "rect", x: 35.1, y: 13.1, w: 28.9, h: 34.4, feather: 0 }, rotation: 0, visible: false, zIndex: 2, locked: false, fabric: "main", view: "waistcoat", useVariants: false, imageVariants: [] },
];

const SUIT_WAISTCOAT_SECTION = {
  id: "waistcoat-customization",
  title: "Waistcoat Style",
  groupIds: ["waistcoat-style"],
  views: ["waistcoat"],
};

const SUIT_WAISTCOAT_GROUP = {
  id: "waistcoat-style",
  name: "Waistcoat Style",
  defaultOptionId: "no-waistcoat",
  options: [
    { id: "no-waistcoat", groupId: "waistcoat-style", name: "No Waistcoat", priceDelta: 0, updates: {
      "waistcoat-single": { type: "position", visible: false },
      "waistcoat-double": { type: "position", visible: false },
    } },
    { id: "single-breasted", groupId: "waistcoat-style", name: "Single Breasted", priceDelta: 0, updates: {
      "waistcoat-single": { type: "position", visible: true },
      "waistcoat-double": { type: "position", visible: false },
    } },
    { id: "double-breasted", groupId: "waistcoat-style", name: "Double Breasted", priceDelta: 0, updates: {
      "waistcoat-single": { type: "position", visible: false },
      "waistcoat-double": { type: "position", visible: true },
    } },
  ],
};

const SUIT_BUTTON_COUNT_GROUPS = [
  {
    id: "single-button-count",
    name: "Single Breasted Buttons",
    defaultOptionId: "single-1-button",
    dependsOn: "notch",
    options: [
      { id: "single-1-button", groupId: "single-button-count", name: "Single Breasted - 1 Button", priceDelta: 0, updates: {} },
      { id: "single-2-buttons", groupId: "single-button-count", name: "Single Breasted - 2 Buttons", priceDelta: 0, updates: {} },
    ],
  },
  {
    id: "double-button-count",
    name: "Double Breasted Buttons",
    defaultOptionId: "double-2-buttons",
    dependsOn: "shawl",
    options: [
      { id: "double-2-buttons", groupId: "double-button-count", name: "Double Breasted - 2 Buttons", priceDelta: 0, updates: {} },
      { id: "double-4-buttons", groupId: "double-button-count", name: "Double Breasted - 4 Buttons", priceDelta: 0, updates: {} },
      { id: "double-6-buttons", groupId: "double-button-count", name: "Double Breasted - 6 Buttons", priceDelta: 0, updates: {} },
    ],
  },
];

const SUIT_BUTTON_LAYOUTS = {
  single: [[51, 53], [51, 64]],
  // First 2 are the existing middle row, 3-4 add the lower row, 5-6 add the upper row.
  double: [[42, 60], [58, 60], [42, 68], [58, 68], [42, 52], [58, 52]],
};
const createSuitButtonNodes = (view, coat, zIndex) => Object.entries(SUIT_BUTTON_LAYOUTS).flatMap(([style, points]) =>
  points.map(([xPercent, yPercent], index) => {
    const width = 36;
    const height = 36;
    const centerX = coat.x + (coat.width * xPercent) / 100;
    const centerY = coat.y + (coat.height * yPercent) / 100;
    const slot = index + 1;
    const title = style === "single" ? "Single Breasted" : "Double Breasted";
    return {
      id: `button-${view}-${style}-${slot}`,
      name: `${title} Button ${slot} - ${view === "front" ? "Front" : "Product"} View`,
      image: "/customizer/suit-button.svg",
      x: Math.round(centerX - width / 2),
      y: Math.round(centerY - height / 2),
      width,
      height,
      rotation: 0,
      visible: true,
      zIndex,
      locked: false,
      fabric: null,
      view,
      svgButton: true,
      buttonStyle: style,
      buttonSlot: slot,
      useVariants: false,
      imageVariants: [],
    };
  })
);
const SUIT_BUTTON_NODES = [
  ...createSuitButtonNodes("front", { x: 265, y: 209, width: 481, height: 576 }, 3),
  ...createSuitButtonNodes("product", { x: 200, y: 150, width: 600, height: 900 }, 2),
];

const SUIT_PAINT_BASE_NODES = [
  { id: "paint-base-front", name: "Paint Front Model Base", image: "/customizer/model-base.png", x: 23, y: 8, width: 965, height: 1431, rotation: 0, visible: true, zIndex: 0, locked: true, fabric: null, view: "paint", paintSide: "front", useVariants: false, imageVariants: [] },
  { id: "paint-base-back", name: "Paint Back Model Base", image: "/customizer/model-back.png", x: 23, y: 8, width: 965, height: 1431, rotation: 0, visible: true, zIndex: 0, locked: true, fabric: null, view: "paint", paintSide: "back", useVariants: false, imageVariants: [] },
];
const SUIT_PAINT_OVERLAY_NODES = [
  { id: "paint-model-front", name: "Front Paint Image", image: "/customizer/pant-front1.png", x: 316, y: 620, width: 368, height: 805, rotation: 0, visible: true, zIndex: 1, locked: false, fabric: "main", view: "paint", paintSide: "front", useVariants: false, imageVariants: [] },
  { id: "paint-model-back", name: "Back Paint Image", image: "/customizer/pant-back1.png", x: 316, y: 620, width: 368, height: 805, rotation: 0, visible: true, zIndex: 1, locked: false, fabric: "main", view: "paint", paintSide: "back", useVariants: false, imageVariants: [] },
];
const SUIT_BACK_LAYER_NODE = {
  id: "coat-back-2",
  name: "Suit Coat Back 2",
  image: "/customizer/suit-coat-back2.png",
  x: 267,
  y: 200,
  width: 480,
  height: 573,
  rotation: 0,
  visible: true,
  zIndex: 2,
  locked: false,
  fabric: "main",
  view: "back",
  useVariants: false,
  imageVariants: [],
};
const SUIT_BACK_STYLE_GROUP = {
  id: "back-coat-style",
  name: "Back Style",
  defaultOptionId: "back-coat-1",
  options: [
    {
      id: "back-coat-1",
      groupId: "back-coat-style",
      name: "Center Vent",
      priceDelta: 0,
      updates: {
        "coat-back": { type: "position", visible: true },
        "coat-back-2": { type: "position", visible: false },
      },
    },
    {
      id: "back-coat-2",
      groupId: "back-coat-style",
      name: "Side Vents",
      priceDelta: 0,
      updates: {
        "coat-back": { type: "position", visible: false },
        "coat-back-2": { type: "position", visible: true },
      },
    },
  ],
};
const SUIT_POCKET_VIEWS = {
  front: {
    // Garment-left is viewer-right in both the front and flat product views.
    centers: { left: [650, 570], leftExtra: [650, 516], right: [370, 570] },
    sizes: { flap: [88, 46], welted: [88, 30], patched: [64, 76] },
    zIndex: 5,
  },
  product: {
    centers: { left: [645, 715], leftExtra: [645, 645], right: [355, 715] },
    sizes: { flap: [110, 58], welted: [110, 38], patched: [80, 94] },
    zIndex: 4,
  },
};
const SUIT_POCKET_NODES = Object.entries(SUIT_POCKET_VIEWS).flatMap(([view, settings]) => [
  { key: "left-1", label: "Left Pocket 1", center: settings.centers.left },
  { key: "left-2", label: "Left Pocket 2", center: settings.centers.leftExtra },
  { key: "right-1", label: "Right Pocket", center: settings.centers.right },
].map(({ key, label, center }) => {
  const [width, height] = settings.sizes.flap;
  return {
    id: `pocket-${view}-${key}`,
    name: `${label} - ${view === "front" ? "Front" : "Product"} View`,
    image: `/customizer/with-flap-${key.startsWith("left") ? "left" : "right"}.png`,
    x: Math.round(center[0] - width / 2),
    y: Math.round(center[1] - height / 2),
    width,
    height,
    rotation: 0,
    visible: false,
    zIndex: settings.zIndex,
    locked: false,
    fabric: "main",
    view,
    pocketLayer: true,
    useVariants: false,
    imageVariants: [],
  };
}));
const SUIT_POCKET_STYLE_OPTIONS = [
  { id: "pocket-with-flap", name: "With flap", kind: "flap", triple: false, left: "/customizer/with-flap-left.png", right: "/customizer/with-flap-right.png" },
  { id: "pocket-double-welted", name: "Double-welted", kind: "welted", triple: false, left: "/customizer/double-welted-left.png", right: "/customizer/double-welted-right.png" },
  { id: "pocket-patched", name: "Patched", kind: "patched", triple: false, left: "/customizer/patched-left.png", right: "/customizer/pathed-right.png" },
  { id: "pocket-with-flap-x3", name: "With flap x3", kind: "flap", triple: true, left: "/customizer/with-flap-left.png", right: "/customizer/with-flap-right.png" },
  { id: "pocket-double-welted-x3", name: "Double-welted x3", kind: "welted", triple: true, left: "/customizer/double-welted-left.png", right: "/customizer/double-welted-right.png" },
].map((pocket) => {
  const updates = {};
  for (const [view, settings] of Object.entries(SUIT_POCKET_VIEWS)) {
    for (const slot of [
      { key: "left-1", side: "left", center: settings.centers.left, visible: true },
      { key: "left-2", side: "left", center: settings.centers.leftExtra, visible: pocket.triple },
      { key: "right-1", side: "right", center: settings.centers.right, visible: true },
    ]) {
      const [width, height] = settings.sizes[pocket.kind];
      const [centerX, centerY] = slot.center;
      const nodeId = `pocket-${view}-${slot.key}`;
      updates[nodeId] = {
        type: "both",
        image: pocket[slot.side],
        visible: slot.visible,
        geometry: { x: Math.round(centerX - width / 2), y: Math.round(centerY - height / 2), width, height },
      };
    }
  }
  return { id: pocket.id, groupId: "coat-pocket-style", name: pocket.name, priceDelta: 0, updates };
});
const SUIT_POCKET_STYLE_GROUP = {
  id: "coat-pocket-style",
  name: "Pockets",
  defaultOptionId: "pocket-with-flap",
  options: SUIT_POCKET_STYLE_OPTIONS,
};
const SUIT_POCKET_SECTION = {
  id: "pocket-customization",
  title: "Pockets",
  groupIds: ["coat-pocket-style"],
  views: ["front", "product"],
};
const SUIT_PRODUCT_BOTTOM_NODE = {
  id: "coat-product-bottom",
  name: "Bottom Coat Layer",
  image: "/customizer/coat-bottom.png",
  x: 200,
  y: 150,
  width: 600,
  height: 900,
  rotation: 0,
  visible: true,
  zIndex: 2,
  locked: false,
  fabric: "main",
  view: "product",
  useVariants: false,
  imageVariants: [],
};
const SUIT_PRODUCT_PANT_NODE = {
  id: "product-pant",
  name: "Product View Pants",
  image: "/customizer/product-pant.png",
  x: 150,
  y: 1000,
  width: 700,
  height: 320,
  rotation: 0,
  visible: true,
  zIndex: 1,
  locked: true,
  fabric: "main",
  view: "product",
  useFabricTexture: true,
  useVariants: false,
  imageVariants: [],
};
const SUIT_PAINT_STYLE_GROUP = {
  id: "paint-style",
  name: "Trouser Style",
  defaultOptionId: "paint-style-2",
  options: [1, 2, 3, 4].map((number) => ({
    id: `paint-style-${number}`,
    groupId: "paint-style",
    name: ["Bell Bottom", "Straight Fit", "Regular Fit", "Loose Fit"][number - 1],
    priceDelta: 0,
    updates: {
      "paint-model-front": { type: "image", image: `/customizer/pant-front${number}.png` },
      "paint-model-back": { type: "image", image: `/customizer/pant-back${number}.png` },
      "pants-front": { type: "both", image: `/customizer/pant-front${number}.png`, visible: true },
      "pants-back": { type: "both", image: `/customizer/pant-back${number}.png`, visible: true },
      "pants-waistcoat": { type: "both", image: `/customizer/pant-front${number}.png`, visible: true },
    },
  })),
};

let suitPaintReferenceCache = null;

function getSuitPaintReference() {
  if (!suitPaintReferenceCache) {
    const reference = ensureSuitWaistcoatView(alignProductViewToFront(suitTemplate("custom-suit")));
    suitPaintReferenceCache = {
      canvas: reference.canvas,
      nodes: reference.nodes.filter((item) => item.view === "paint"),
      sections: reference.sections.filter((section) => section.views?.includes("paint")),
      paintStyle: reference.groups.find((item) => item.id === "paint-style"),
    };
  }
  return suitPaintReferenceCache;
}

export function ensureTrouserPaintView(template) {
  if (!template || !(template.nodes || []).some((item) => ["left-leg", "right-leg", "product-leg"].includes(item.id))) return template;

  const withFabricSection = (sections) => {
    const existingFabricSection = sections.find((section) => section.id === "fabric" || section.kind === "fabric");
    const fabricSection = {
      ...(existingFabricSection || { id: "fabric", title: "Fabric", kind: "fabric" }),
      views: ["paint"],
    };
    return [fabricSection, ...sections.filter((section) => section !== existingFabricSection)];
  };

  if (template.trouserPaintViewMigration === "suit-paint-v2") {
    const sections = withFabricSection(template.sections || []);
    const groups = (template.groups || []).map((group) => group.id !== "paint-style" ? group : ({
      ...group,
      name: SUIT_PAINT_STYLE_GROUP.name,
      options: group.options.map((option) => ({
        ...option,
        name: SUIT_PAINT_STYLE_GROUP.options.find((item) => item.id === option.id)?.name ?? option.name,
      })),
    }));
    const alreadyHasFabricSection = template.sections?.some((section) =>
      (section.id === "fabric" || section.kind === "fabric") && section.views?.includes("paint")
    );
    return alreadyHasFabricSection ? { ...template, groups } : { ...template, sections, groups };
  }

  const suitPaint = getSuitPaintReference();
  const paintNodes = suitPaint.nodes;
  const canonicalById = new Map(paintNodes.map((item) => [item.id, item]));
  const existingIds = new Set((template.nodes || []).map((item) => item.id));
  const nodes = (template.nodes || []).map((item) => canonicalById.has(item.id)
    ? { ...item, ...JSON.parse(JSON.stringify(canonicalById.get(item.id))) }
    : item);
  nodes.push(...paintNodes.filter((item) => !existingIds.has(item.id)).map((item) => JSON.parse(JSON.stringify(item))));

  const paintStyle = suitPaint.paintStyle;
  const trouserPaintStyle = {
    ...paintStyle,
    options: paintStyle.options.map((option) => ({
      ...option,
      updates: Object.fromEntries(Object.entries(option.updates || {})
        .filter(([nodeId]) => ["paint-model-front", "paint-model-back"].includes(nodeId))),
    })),
  };
  const groups = [
    ...(template.groups || []).filter((item) => item.id !== "paint-style"),
    JSON.parse(JSON.stringify(trouserPaintStyle)),
  ];
  const sections = withFabricSection(JSON.parse(JSON.stringify(suitPaint.sections)));

  return {
    ...template,
    canvas: { ...suitPaint.canvas },
    viewMode: "paint-only",
    trouserPaintViewMigration: "suit-paint-v2",
    nodes,
    groups,
    sections,
  };
}

export function ensureRealFrontShirtPocketBodyEditable(template) {
  if (!template || template.productId !== "real-front-shirt") return template;
  const collarOptionDetails = {
    "collar-buttondown": { name: "Cutaway", image: "/customizer/collar-buttondown.png" },
    "collar-club": { name: "Club Collar", image: "/customizer/collar-club.png" },
    "collar-band": { name: "Classic", image: "/customizer/collar-band.png" },
    "collar-cutaway": { name: "Spread", image: "/customizer/collar-cutaway.png" },
    "collar-point": { name: "Large", image: "/customizer/collar-point.png" },
    "collar-wing": { name: "Mandarin", image: "/customizer/collar-wing.png" },
  };
  const shirtGroups = (template.groups || []).map((group) => {
    if (group.id !== "collar-style") return group;
    const options = group.options.filter((option) => option.id !== "collar-spread").map((option) => {
      const details = collarOptionDetails[option.id];
      if (!details) return option;
      const updates = { ...(option.updates || {}) };
      for (const nodeId of ["collar-product", "collar-front"]) {
        if (updates[nodeId]) updates[nodeId] = { ...updates[nodeId], image: details.image };
      }
      // collar-point.png is a cropped collar asset; unlike the other collar
      // files, it is not laid out on the full 2480x3508 shirt canvas.
      if (option.id === "collar-point" && updates["collar-product"]) {
        updates["collar-product"] = {
          ...updates["collar-product"],
          geometry: { x: 421, y: 435, width: 158, height: 62 },
        };
      }
      return { ...option, name: details.name, updates };
    });
    const byId = new Map(options.map((option) => [option.id, option]));
    const additions = [
      { id: "buttondown-collar", name: "Buttondown Collar", image: "/customizer/buttondown-collar.png", sourceId: "collar-buttondown" },
      { id: "shallow-collar", name: "Shallow Collar", image: "/customizer/shallow-collar.png", sourceId: "collar-cutaway" },
    ].filter((entry) => !byId.has(entry.id)).map((entry) => {
      const source = byId.get(entry.sourceId) || options[0];
      const updates = Object.fromEntries(Object.entries(source?.updates || {}).map(([nodeId, update]) => [
        nodeId,
        ["collar-product", "collar-front"].includes(nodeId) ? { ...update, image: entry.image } : update,
      ]));
      return { ...source, id: entry.id, groupId: group.id, name: entry.name, priceDelta: 0, updates };
    });
    return { ...group, options: [...options, ...additions] };
  });
  const collarKeys = shirtGroups
    .find((group) => group.id === "collar-style")?.options
    .map((option) => `collar-style:${option.id}`) || [];
  const shirtNodes = template.nodes || [];
  const frontBody = shirtNodes.find((node) => node.id === "body-front");
  const productBody = shirtNodes.find((node) => node.id === "body-product");
  return {
    ...template,
    nodes: (template.nodes || []).map((item) => ["pocket-front", "pocket-product"].includes(item.id)
      ? { ...item, visible: false, locked: false, pocketLayer: true }
      : item),
    groups: shirtGroups.map((group) => group.id !== "pocket-style"
      ? group
      : {
          ...group,
          options: (group.options || []).map((option) => {
            const name = option.id === "pocket-point"
              ? "Standard"
              : option.id === "pocket-square"
                ? "Straight"
                : option.name;
            const updates = Object.fromEntries(Object.entries(option.updates || {})
              .filter(([nodeId]) => !["collar-front", "collar-product"].includes(nodeId)));
            const pocketLayouts = { ...(option.pocketLayouts || {}) };
            for (const nodeId of ["pocket-front", "pocket-product"]) {
              const update = updates[nodeId];
              if (option.id === "no-pocket") {
                updates[nodeId] = { ...(update || {}), type: "position", visible: false };
              } else if (update) {
                updates[nodeId] = {
                  ...update,
                  type: update.type === "image" ? "both" : update.type,
                  visible: true,
                };
              }
            }
            if (option.id !== "no-pocket") {
              for (const key of collarKeys) {
                const layout = { ...(pocketLayouts[key] || {}) };
                const collarId = key.slice("collar-style:".length);
                const collarOption = shirtGroups
                  .find((candidate) => candidate.id === "collar-style")
                  ?.options.find((candidate) => candidate.id === collarId);
                const frontBodyGeometry = {
                  ...frontBody,
                  ...(collarOption?.updates?.["body-front"]?.geometry || {}),
                  ...(layout["body-front"]?.geometry || {}),
                };
                const productBodyGeometry = {
                  ...productBody,
                  ...(collarOption?.updates?.["body-product"]?.geometry || {}),
                  ...(layout["body-product"]?.geometry || {}),
                };
                // Pocket overlays use the same full-size shirt artboard as
                // the body. Matching their frames keeps the pocket pixels
                // anchored to the shirt in both views and for every collar.
                if (frontBody) {
                  layout["pocket-front"] = {
                    ...(layout["pocket-front"] || {}),
                    type: "position",
                    geometry: {
                      x: frontBodyGeometry.x,
                      y: frontBodyGeometry.y,
                      width: frontBodyGeometry.width,
                      height: frontBodyGeometry.height,
                    },
                  };
                }
                if (productBody) {
                  layout["pocket-product"] = {
                    ...(layout["pocket-product"] || {}),
                    type: "position",
                    geometry: {
                      x: productBodyGeometry.x,
                      y: productBodyGeometry.y,
                      width: productBodyGeometry.width,
                      height: productBodyGeometry.height,
                    },
                  };
                }
                if (Object.keys(layout).length) pocketLayouts[key] = layout;
              }
              for (const nodeId of ["pocket-front", "pocket-product", "body-front", "body-product"]) {
                const update = updates[nodeId];
                if (!update?.geometry) continue;
                const { geometry: _geometry, ...remaining } = update;
                if (Object.keys(remaining).some((key) => key !== "type")) updates[nodeId] = remaining;
                else delete updates[nodeId];
              }
            }
            return {
              ...option,
              name,
              updates,
              pocketLayouts: Object.keys(pocketLayouts).length ? pocketLayouts : undefined,
              lockedNodeIds: (option.lockedNodeIds || []).filter((nodeId) => !["body-front", "body-product"].includes(nodeId)),
            };
          }),
        }),
  };
}

export function ensureShirtPantsOverlay(template) {
  if (!template) return template;
  const isShirtTemplate = (template.nodes || []).some((item) => item.id === "model-base" && item.view === "front")
    && (template.nodes || []).some((item) => item.id === "body-front" && item.view === "front");
  if (!isShirtTemplate || template.shirtPantsOverlayMigration === "suit-front-pants-v1") return template;

  const pants = {
    id: "shirt-pants-front",
    name: "Front View Trousers",
    image: "/customizer/pant-front1.png",
    x: 318,
    y: 622,
    width: 369,
    height: 673,
    rotation: 0,
    visible: true,
    // Keep trousers above the model but behind the shirt, so they cannot cover
    // the shirt hem or sleeve cuffs where the layers overlap.
    zIndex: 0.5,
    locked: false,
    fabric: "main",
    view: "front",
    useFabricTexture: true,
    useVariants: false,
    imageVariants: [],
  };
  const nodes = (template.nodes || []).some((item) => item.id === pants.id)
    ? template.nodes.map((item) => item.id === pants.id ? { ...item, ...pants } : item)
    : [...(template.nodes || []), pants];
  return { ...template, nodes, shirtPantsOverlayMigration: "suit-front-pants-v1" };
}

export function ensureSuitWaistcoatView(template) {
  if (!template || template.productId !== "custom-suit") return template;
  const hasWaistcoatView = template.nodes?.some((item) => item.view === "waistcoat");
  let nodes = hasWaistcoatView
    ? template.nodes
    : [...(template.nodes || []), ...JSON.parse(JSON.stringify(SUIT_WAISTCOAT_NODES))];
  nodes = nodes.filter((item) => item.id !== "buttons-front" && item.id !== "buttons-product");
  const existingButtonNodeIds = new Set(nodes.map((item) => item.id));
  nodes = [
    ...nodes,
    ...SUIT_BUTTON_NODES.filter((item) => !existingButtonNodeIds.has(item.id)).map((item) => JSON.parse(JSON.stringify(item))),
  ];
  const canonicalButtons = new Map(SUIT_BUTTON_NODES.map((node) => [node.id, node]));
  nodes = nodes.map((node) => {
    if (!node.svgButton) return node;
    const canonical = canonicalButtons.get(node.id);
    if (!canonical) return node;
    const outsideCanvas = node.x < 0 || node.y < 0 || node.x >= template.canvas.width || node.y >= template.canvas.height;
    return {
      ...node,
      locked: false,
      ...(outsideCanvas && { x: canonical.x, y: canonical.y, width: canonical.width, height: canonical.height }),
    };
  });
  const existingPocketNodeIds = new Set(nodes.map((node) => node.id));
  nodes = [
    ...nodes,
    ...SUIT_POCKET_NODES.filter((node) => !existingPocketNodeIds.has(node.id)).map((node) => JSON.parse(JSON.stringify(node))),
  ];
  if (!nodes.some((node) => node.id === SUIT_BACK_LAYER_NODE.id)) {
    const backCoat = nodes.find((node) => node.id === "coat-back");
    nodes.push({
      ...SUIT_BACK_LAYER_NODE,
      ...(backCoat && { x: backCoat.x, y: backCoat.y, width: backCoat.width, height: backCoat.height }),
    });
  }
  if (!nodes.some((node) => node.id === SUIT_PRODUCT_BOTTOM_NODE.id)) {
    nodes.push(JSON.parse(JSON.stringify(SUIT_PRODUCT_BOTTOM_NODE)));
  }
  if (!nodes.some((node) => node.id === SUIT_PRODUCT_PANT_NODE.id)) {
    nodes.push(JSON.parse(JSON.stringify(SUIT_PRODUCT_PANT_NODE)));
  }
  const currentPaintNodes = nodes.filter((item) => item.view === "paint");
  const paintNodeIds = new Set(currentPaintNodes.map((item) => item.id));
  const requiredPaintNodes = [...SUIT_PAINT_BASE_NODES, ...SUIT_PAINT_OVERLAY_NODES];
  const missingPaintNodes = requiredPaintNodes.filter((item) => !paintNodeIds.has(item.id));
  nodes = [
    ...nodes.map((item) => {
      if (item.view === "waistcoat" && (item.id === "waistcoat-single" || item.id === "waistcoat-double")) {
        const originalWaistcoat = SUIT_WAISTCOAT_NODES.find((node) => node.id === item.id);
        return { ...item, image: originalWaistcoat.image, imageVariants: [], fabric: "main", fabricBlend: undefined, useFabricTexture: true, visible: false, locked: false };
      }
      if (item.view !== "paint") return item;
      if (item.id.startsWith("paint-base-")) return { ...item, zIndex: 0 };
      const paintSide = item.paintSide || (item.id.includes("back") ? "back" : item.id.includes("front") ? "front" : undefined);
      const oldPaintImage = item.id === "paint-model-front"
        ? "/customizer/loosefit-front.png"
        : item.id === "paint-model-back" ? "/customizer/loosefit-back.png" : null;
      const defaultPaintNode = SUIT_PAINT_OVERLAY_NODES.find((node) => node.id === item.id);
      return {
        ...item,
        ...(oldPaintImage && item.image?.endsWith(oldPaintImage) && defaultPaintNode && {
          image: defaultPaintNode.image,
          x: defaultPaintNode.x,
          y: defaultPaintNode.y,
          width: defaultPaintNode.width,
          height: defaultPaintNode.height,
          imageVariants: [],
        }),
        ...(paintSide && { paintSide }),
        ...(item.id === "paint-model-front" && { name: "Front Paint Image" }),
        ...(item.id === "paint-model-back" && { name: "Back Paint Image" }),
        ...(["paint-model-front", "paint-model-back"].includes(item.id) && { locked: false }),
        zIndex: Math.max(1, Number(item.zIndex) || 0),
      };
    }),
    ...missingPaintNodes.map((item) => JSON.parse(JSON.stringify(item))),
  ];
  const paintFront = nodes.find((item) => item.id === "paint-model-front");
  const paintBack = nodes.find((item) => item.id === "paint-model-back");
  if (paintFront && paintBack) {
    const frontPaintBase = nodes.find((item) => item.id === "paint-base-front") || SUIT_PAINT_BASE_NODES[0];
    const backPaintBase = nodes.find((item) => item.id === "paint-base-back") || SUIT_PAINT_BASE_NODES[1];
    const frontBase = nodes.find((item) => item.id === "model-base" && item.view === "front");
    const backBase = nodes.find((item) => item.view === "back" && Number(item.zIndex) === 0) || nodes.find((item) => item.id === "paint-base-back");
    const waistcoatBase = nodes.find((item) => item.id === "waistcoat-model-base");
    const geometryFor = (paintNode, paintBase, base) => {
      if (!base || !paintBase?.width || !paintBase?.height) {
        return { x: paintNode.x, y: paintNode.y, width: paintNode.width, height: paintNode.height };
      }
      return {
        x: Math.round(base.x + ((paintNode.x - paintBase.x) / paintBase.width) * base.width),
        y: Math.round(base.y + ((paintNode.y - paintBase.y) / paintBase.height) * base.height),
        width: Math.round((paintNode.width / paintBase.width) * base.width),
        height: Math.round((paintNode.height / paintBase.height) * base.height),
      };
    };
    const pantNode = (id, name, view, paintNode, paintBase, base) => ({
      ...paintNode,
      id,
      name,
      view,
      paintSide: undefined,
      ...geometryFor(paintNode, paintBase, base),
      visible: true,
      zIndex: 1.5,
      locked: false,
      fabric: "main",
      useFabricTexture: true,
    });
    const paintViewNodes = [
      pantNode("pants-front", "Front View Pants", "front", paintFront, frontPaintBase, frontBase),
      pantNode("pants-back", "Back View Pants", "back", paintBack, backPaintBase, backBase),
      pantNode("pants-waistcoat", "Waistcoat View Pants", "waistcoat", paintFront, frontPaintBase, waistcoatBase),
    ];
    const paintViewNodeIds = new Set(nodes.map((item) => item.id));
    nodes = [
      ...nodes.map((item) => paintViewNodes.some((paintNode) => paintNode.id === item.id)
        ? { ...item, visible: true, locked: false, fabric: "main", useFabricTexture: true }
        : item),
      ...paintViewNodes.filter((item) => !paintViewNodeIds.has(item.id)),
    ];
  }
  const sections = (template.sections || [])
    .filter((section) => !["button-count", "button-color"].includes(section.id))
    .filter((section) => !["coat-middle-fabric", "coat-bottom-fabric"].includes(section.id))
    .filter((section) => !(section.kind === "fabric" && section.views?.length && section.views.every((view) => view === "paint" || view === "waistcoat")))
    .map((section) => section.kind === "fabric" && section.views
      ? { ...section, views: section.views.filter((view) => view !== "paint" && view !== "waistcoat" && view !== "back") }
      : section);
  const groups = template.groups || [];
  const normalizedGroups = groups.map((group) => group.id === "paint-style"
    ? {
        ...SUIT_PAINT_STYLE_GROUP,
        ...group,
        name: SUIT_PAINT_STYLE_GROUP.name,
        defaultOptionId: SUIT_PAINT_STYLE_GROUP.defaultOptionId,
        options: SUIT_PAINT_STYLE_GROUP.options.map((paintOption) => {
          const savedOption = group.options?.find((option) => option.id === paintOption.id);
          return savedOption
            ? { ...paintOption, ...savedOption, name: paintOption.name, updates: { ...paintOption.updates, ...savedOption.updates } }
            : JSON.parse(JSON.stringify(paintOption));
        }),
      }
    : group);
  const existingGroup = groups.find((group) => group.id === "waistcoat-style");
  const hasNoWaistcoatOption = existingGroup?.options?.some((option) => option.id === "no-waistcoat");
  const nextGroup = existingGroup && !hasNoWaistcoatOption
    ? {
        ...existingGroup,
        defaultOptionId: "no-waistcoat",
        options: [JSON.parse(JSON.stringify(SUIT_WAISTCOAT_GROUP.options[0])), ...existingGroup.options],
      }
    : existingGroup;
  const groupsWithButtonCounts = normalizedGroups.map((group) => {
    if (group.id === "coat-style") {
      return {
        ...group,
        options: group.options.map((option) => {
          const updates = { ...(option.updates || {}) };
          delete updates["buttons-front"];
          return { ...option, updates };
        }),
      };
    }
    return group;
  });
  const groupsWithWaistcoat = existingGroup
    ? groupsWithButtonCounts.map((group) => group.id === existingGroup.id ? nextGroup : group)
    : [...groupsWithButtonCounts, JSON.parse(JSON.stringify(SUIT_WAISTCOAT_GROUP))];
  const existingBackGroup = groupsWithWaistcoat.find((group) => group.id === SUIT_BACK_STYLE_GROUP.id);
  const groupsWithBackStyle = existingBackGroup
    ? groupsWithWaistcoat.map((group) => group.id === SUIT_BACK_STYLE_GROUP.id
      ? { ...SUIT_BACK_STYLE_GROUP, ...group, name: SUIT_BACK_STYLE_GROUP.name, options: SUIT_BACK_STYLE_GROUP.options.map((option) => {
          const saved = group.options?.find((item) => item.id === option.id);
          return saved ? { ...option, ...saved, name: option.name, updates: { ...option.updates, ...saved.updates } } : JSON.parse(JSON.stringify(option));
        }) }
      : group)
    : [...groupsWithWaistcoat, JSON.parse(JSON.stringify(SUIT_BACK_STYLE_GROUP))];
  const groupsWithCounts = SUIT_BUTTON_COUNT_GROUPS.reduce((result, buttonGroup) => {
    const existing = result.find((group) => group.id === buttonGroup.id);
    if (!existing) return [...result, JSON.parse(JSON.stringify(buttonGroup))];
    const requiredIds = new Set(buttonGroup.options.map((option) => option.id));
    const options = buttonGroup.options.map((option) => {
      const saved = existing.options.find((item) => item.id === option.id);
      const next = saved ? { ...saved, name: option.name } : JSON.parse(JSON.stringify(option));
      const updates = { ...(next.updates || {}) };
      // Legacy coat geometry is removed; button geometry is migrated into the selected lapel/count layout below.
      delete updates["coat-front"];
      return { ...next, updates };
    });
    return result.map((group) => group.id === buttonGroup.id
      ? {
          ...group,
          name: buttonGroup.name,
          dependsOn: buttonGroup.dependsOn,
          defaultOptionId: buttonGroup.defaultOptionId,
          options: [
            ...options,
            ...existing.options.filter((option) => !requiredIds.has(option.id)).map((option) => {
              const updates = { ...(option.updates || {}) };
              delete updates["coat-front"];
              return { ...option, updates };
            }),
          ],
        }
      : group);
  }, groupsWithBackStyle);
  const groupsWithDoubleBreastedNotch = groupsWithCounts.map((group) => {
    const isDoubleBreasted = group.id === "lapel-shawl";
    const isSingleBreasted = group.id === "lapel-notch";
    if (!isDoubleBreasted && !isSingleBreasted) return group;
    const additions = (isDoubleBreasted ? [
      ["double-breasted-notch-standard", "Notch Standard", 1, "shawl-7"],
      ["double-breasted-notch-wide", "Notch Wide", 1.08, "shawl-7"],
    ] : [
      ["single-breasted-notch-slim", "Notch Slim", 0.94, "notch-2"],
      ["single-breasted-notch-wide", "Notch Wide", 1.08, "notch-2"],
      ["single-breasted-shawl-standard", "Shawl Standard", 1, "notch-3"],
      ["single-breasted-shawl-wide", "Shawl Wide", 1, "notch-3"],
    ]).filter(([id]) => !group.options.some((option) => option.id === id))
      .map(([id, name, scale, sourceId]) => {
        const reference = group.options.find((option) => option.id === sourceId) || group.options[0];
        if (!reference) return null;
        const option = JSON.parse(JSON.stringify(reference));
        for (const nodeId of ["coat-front", "coat-product"]) {
          const geometry = option.updates?.[nodeId]?.geometry;
          if (!geometry) continue;
          const previousWidth = Number(geometry.width) || 0;
          const nextWidth = previousWidth * scale;
          geometry.width = nextWidth;
          if (Number.isFinite(geometry.x)) geometry.x -= (nextWidth - previousWidth) / 2;
        }
        if (id === "single-breasted-shawl-standard" || id === "single-breasted-shawl-wide") {
          ["coat-front", "coat-product"].forEach((nodeId) => {
            if (option.updates?.[nodeId]) option.updates[nodeId].image = `/customizer/${id}.png`;
          });
        }
        return { ...option, id, groupId: group.id, name };
      }).filter(Boolean);
    return additions.length ? { ...group, options: [...group.options, ...additions] } : group;
  });
  const groupsWithAlignedShawlWidths = groupsWithDoubleBreastedNotch.map((group) => {
    if (group.id !== "lapel-notch") return group;
    const standard = group.options.find((option) => option.id === "single-breasted-shawl-standard");
    if (!standard) return group;
    const sharedGeometry = Object.fromEntries(["coat-front", "coat-product", "pants-front"]
      .map((nodeId) => [nodeId, standard.updates?.[nodeId]?.geometry])
      .filter(([, geometry]) => geometry));
    return {
      ...group,
      options: group.options.map((option) => {
        if (!["single-breasted-shawl-standard", "single-breasted-shawl-wide"].includes(option.id)) return option;
        const updates = { ...(option.updates || {}) };
        for (const [nodeId, geometry] of Object.entries(sharedGeometry)) {
          if (!updates[nodeId]) continue;
          updates[nodeId] = {
            ...updates[nodeId],
            ...(nodeId.startsWith("coat-") && { image: `/customizer/${option.id}.png` }),
            geometry: { ...geometry, ...(updates[nodeId].geometry || {}) },
          };
        }
        return { ...option, updates };
      }),
    };
  });
  const buttonNodeIds = new Set(nodes.filter((node) => node.svgButton).map((node) => node.id));
  const buttonCountGroups = {
    "lapel-notch": groupsWithAlignedShawlWidths.find((group) => group.id === "single-button-count"),
    "lapel-shawl": groupsWithAlignedShawlWidths.find((group) => group.id === "double-button-count"),
  };
  const groupsWithLapelButtonLayouts = groupsWithAlignedShawlWidths.map((group) => {
    if (!["lapel-notch", "lapel-shawl"].includes(group.id)) return group;
    const countGroup = buttonCountGroups[group.id];
    return {
      ...group,
      options: group.options.map((option) => {
        const buttonLayouts = { ...(option.buttonLayouts || {}) };
        for (const countOption of countGroup?.options || []) {
          const layout = { ...(buttonLayouts[countOption.id] || {}) };
          for (const nodeId of buttonNodeIds) {
            const lapelUpdate = option.updates?.[nodeId];
            const countUpdate = countOption.updates?.[nodeId];
            const existingLayout = layout[nodeId];
            if (existingLayout) continue;
            if (!lapelUpdate && !countUpdate) continue;
            layout[nodeId] = {
              ...(lapelUpdate || {}),
              ...(countUpdate || {}),
              type: "position",
              geometry: { ...(lapelUpdate?.geometry || {}), ...(countUpdate?.geometry || {}) },
            };
          }
          if (Object.keys(layout).length) buttonLayouts[countOption.id] = layout;
        }
        return { ...option, buttonLayouts };
      }),
    };
  }).map((group) => {
    if (!["single-button-count", "double-button-count"].includes(group.id)) return group;
    return {
      ...group,
      options: group.options.map((option) => {
        const updates = { ...(option.updates || {}) };
        for (const nodeId of buttonNodeIds) delete updates[nodeId];
        return { ...option, updates };
      }),
    };
  });
  const existingPocketGroup = groupsWithLapelButtonLayouts.find((group) => group.id === SUIT_POCKET_STYLE_GROUP.id);
  const pocketOptionIds = new Set(SUIT_POCKET_STYLE_OPTIONS.map((option) => option.id));
  const pocketOptions = SUIT_POCKET_STYLE_OPTIONS.map((option) => {
    const saved = existingPocketGroup?.options.find((item) => item.id === option.id);
    return saved
      ? { ...option, ...saved, name: option.name, updates: { ...option.updates, ...saved.updates } }
      : JSON.parse(JSON.stringify(option));
  });
  const groupsWithPocketStyle = existingPocketGroup
    ? groupsWithLapelButtonLayouts.map((group) => group.id === existingPocketGroup.id
      ? {
          ...SUIT_POCKET_STYLE_GROUP,
          ...group,
          name: SUIT_POCKET_STYLE_GROUP.name,
          defaultOptionId: pocketOptionIds.has(group.defaultOptionId) ? group.defaultOptionId : SUIT_POCKET_STYLE_GROUP.defaultOptionId,
          options: [...pocketOptions, ...group.options.filter((option) => !pocketOptionIds.has(option.id))],
        }
      : group)
    : [...groupsWithLapelButtonLayouts, JSON.parse(JSON.stringify(SUIT_POCKET_STYLE_GROUP))];
  const groupsWithNotchOverlayLayouts = (() => {
    const notchGroup = groupsWithPocketStyle.find((group) => group.id === "lapel-notch");
    const referenceNotch = notchGroup?.options.find((option) => option.id === "notch-1")
      || notchGroup?.options.find((option) => option.id === notchGroup.defaultOptionId)
      || notchGroup?.options[0];
    // Copy the saved reference placements once; after that each Notch option can be adjusted independently.
    const shouldCopyReferenceLayouts = template.notchLapelLayoutsMigration !== "notch-1-to-remaining-v1";
    const notchOptionIds = notchGroup?.options.map((option) => option.id) || [];
    const referenceButtonLayouts = referenceNotch?.buttonLayouts || {};
    return groupsWithPocketStyle.map((group) => {
      if (group.id === "lapel-notch") {
        return {
          ...group,
          options: group.options.map((option) => {
            const copyReference = shouldCopyReferenceLayouts && option.id !== referenceNotch?.id;
            const existingLayouts = copyReference ? {} : (option.buttonLayouts || {});
            const countIds = new Set([...Object.keys(referenceButtonLayouts), ...Object.keys(existingLayouts)]);
            const buttonLayouts = Object.fromEntries([...countIds].map((countId) => {
              const defaults = referenceButtonLayouts[countId] || {};
              const existing = existingLayouts[countId] || {};
              const nodeIds = new Set([...Object.keys(defaults), ...Object.keys(existing)]);
              return [countId, Object.fromEntries([...nodeIds].map((nodeId) => {
                const base = defaults[nodeId] || {};
                const override = existing[nodeId] || {};
                return [nodeId, {
                  ...base,
                  ...override,
                  ...((base.geometry || override.geometry) ? { geometry: { ...(base.geometry || {}), ...(override.geometry || {}) } } : {}),
                }];
              }))];
            }));
            return { ...option, buttonLayouts };
          }),
        };
      }
      if (group.id === SUIT_POCKET_STYLE_GROUP.id) {
        return {
          ...group,
          options: group.options.map((option) => {
            const pocketLayouts = { ...(option.pocketLayouts || {}) };
            const referenceNotchKey = `lapel-notch:${referenceNotch?.id}`;
            const savedReferenceLayout = pocketLayouts[referenceNotchKey] || {};
            const basePocketLayout = Object.fromEntries(Object.entries(option.updates || {})
              .filter(([nodeId]) => nodeId.startsWith("pocket-front-") || nodeId.startsWith("pocket-product-"))
              .map(([nodeId, update]) => [nodeId, {
                type: "position",
                ...(update.geometry && { geometry: update.geometry }),
                ...(typeof update.visible === "boolean" && { visible: update.visible }),
                ...(Number.isFinite(update.zIndex) && { zIndex: update.zIndex }),
              }]));
            const referenceLayout = Object.fromEntries([...new Set([...Object.keys(basePocketLayout), ...Object.keys(savedReferenceLayout)])].map((nodeId) => {
              const base = basePocketLayout[nodeId] || {};
              const override = savedReferenceLayout[nodeId] || {};
              return [nodeId, {
                ...base,
                ...override,
                ...((base.geometry || override.geometry) ? { geometry: { ...(base.geometry || {}), ...(override.geometry || {}) } } : {}),
              }];
            }));
            if (referenceLayout) {
              for (const notchOptionId of notchOptionIds) {
                const key = `lapel-notch:${notchOptionId}`;
                const copyReference = shouldCopyReferenceLayouts && notchOptionId !== referenceNotch?.id;
                const existing = copyReference ? {} : (pocketLayouts[key] || {});
                pocketLayouts[key] = Object.fromEntries([...new Set([...Object.keys(referenceLayout), ...Object.keys(existing)])].map((nodeId) => {
                  const base = referenceLayout[nodeId] || {};
                  const override = existing[nodeId] || {};
                  return [nodeId, {
                    ...base,
                    ...override,
                    ...((base.geometry || override.geometry) ? { geometry: { ...(base.geometry || {}), ...(override.geometry || {}) } } : {}),
                  }];
                }));
              }
            }
            return { ...option, pocketLayouts };
          }),
        };
      }
      return group;
    });
  })();
  // Move per-lapel trouser placements out of trouser-fit options and onto the
  // lapel option itself. Keep the trouser fit as the sub-key, preserving each
  // existing lapel/fit placement while preventing pocket options from owning pants.
  const groupsWithLapelPaintLayouts = (() => {
    const layoutsByLapelOption = new Map();
    const remainingByPaintOption = new Map();
    const paintGroup = groupsWithNotchOverlayLayouts.find((group) => group.id === "paint-style");
    for (const paintOption of paintGroup?.options || []) {
      const remainingLayouts = { ...(paintOption.lapelLayouts || {}) };
      for (const [lapelKey, layout] of Object.entries(paintOption.lapelLayouts || {})) {
        const separator = lapelKey.indexOf(":");
        if (separator < 0) continue;
        const lapelGroupId = lapelKey.slice(0, separator);
        const lapelOptionId = lapelKey.slice(separator + 1);
        if (!["lapel-notch", "lapel-shawl"].includes(lapelGroupId)) continue;
        const lapelGroup = groupsWithNotchOverlayLayouts.find((group) => group.id === lapelGroupId);
        if (!lapelGroup?.options.some((option) => option.id === lapelOptionId)) continue;
        const lapelOptionKey = `${lapelGroupId}:${lapelOptionId}`;
        const paintLayouts = layoutsByLapelOption.get(lapelOptionKey) || {};
        paintLayouts[paintOption.id] = { ...(paintLayouts[paintOption.id] || {}), ...layout };
        layoutsByLapelOption.set(lapelOptionKey, paintLayouts);
        delete remainingLayouts[lapelKey];
      }
      remainingByPaintOption.set(paintOption.id, remainingLayouts);
    }

    return groupsWithNotchOverlayLayouts.map((group) => {
      if (group.id === "paint-style") {
        return {
          ...group,
          options: group.options.map((option) => {
            const lapelLayouts = remainingByPaintOption.get(option.id) || option.lapelLayouts || {};
            return { ...option, lapelLayouts: Object.keys(lapelLayouts).length ? lapelLayouts : undefined };
          }),
        };
      }
      if (["lapel-notch", "lapel-shawl"].includes(group.id)) {
        return {
          ...group,
          options: group.options.map((option) => {
            const migratedLayouts = layoutsByLapelOption.get(`${group.id}:${option.id}`) || {};
            const paintLayouts = { ...migratedLayouts };
            for (const [paintOptionId, layout] of Object.entries(option.paintLayouts || {})) {
              paintLayouts[paintOptionId] = { ...(paintLayouts[paintOptionId] || {}), ...layout };
            }
            return { ...option, paintLayouts: Object.keys(paintLayouts).length ? paintLayouts : undefined };
          }),
        };
      }
      if (group.id === "coat-pocket-style") {
        return {
          ...group,
          options: group.options.map((option) => {
            const updates = { ...(option.updates || {}) };
            for (const nodeId of Object.keys(updates)) {
              if (nodeId.startsWith("pants-") || nodeId.startsWith("paint-model-")) delete updates[nodeId];
            }
            const pocketLayouts = Object.fromEntries(Object.entries(option.pocketLayouts || {}).map(([key, layout]) => [
              key,
              Object.fromEntries(Object.entries(layout).filter(([nodeId]) => !nodeId.startsWith("pants-") && !nodeId.startsWith("paint-model-"))),
            ]).filter(([, layout]) => Object.keys(layout).length));
            return {
              ...option,
              updates,
              pocketLayouts: Object.keys(pocketLayouts).length ? pocketLayouts : undefined,
            };
          }),
        };
      }
      return group;
    });
  })();
  const sectionsWithButtons = sections.map((section) => section.id === "coat-customization"
    ? { ...section, groupIds: [...new Set([...(section.groupIds || []), "single-button-count", "double-button-count"])] }
    : section);
  const sectionsWithLayerFabrics = [
    { id: "inside-fabric", title: "Internal lining", kind: "node-fabric", nodeIds: ["coat-product-middle", "coat-product-bottom"], views: ["product"] },
    { id: "back-coat-customization", title: "Back Style", groupIds: ["back-coat-style"], views: ["product", "front", "back"] },
  ].reduce((nextSections, section) => nextSections.some((item) => item.id === section.id)
    ? nextSections.map((item) => item.id === section.id ? { ...section, ...item, ...section } : item)
    : [...nextSections, section], sectionsWithButtons);
  const sectionsWithPockets = sectionsWithLayerFabrics.some((section) => section.id === SUIT_POCKET_SECTION.id)
    ? sectionsWithLayerFabrics.map((section) => section.id === SUIT_POCKET_SECTION.id ? { ...SUIT_POCKET_SECTION, ...section, ...SUIT_POCKET_SECTION } : section)
    : [...sectionsWithLayerFabrics, JSON.parse(JSON.stringify(SUIT_POCKET_SECTION))];
  const groupsWithCleanShirtOptions = groupsWithLapelPaintLayouts.map((group) => {
    const shirtCanBeAdjustedHere = ["lapel-shawl", "lapel-notch"].includes(group.id);
    return {
      ...group,
      options: group.options.map((option) => {
        const updates = { ...(option.updates || {}) };
        if (!shirtCanBeAdjustedHere) delete updates["shirt-base"];
        return {
          ...option,
          updates,
          ...(shirtCanBeAdjustedHere && {
            lockedNodeIds: (option.lockedNodeIds || []).filter((nodeId) => nodeId !== "shirt-base"),
          }),
        };
      }),
    };
  });
  // The one-button notch option used to hide the front trouser paint overlay.
  // Keep any saved geometry, but make that overlay visible for the customer paint view.
  const groupsWithVisibleSingleButtonPaint = groupsWithCleanShirtOptions.map((group) => {
    if (group.id !== "single-button-count") return group;
    return {
      ...group,
      options: group.options.map((option) => {
        if (option.id !== "single-1-button") return option;
        const pantsUpdate = option.updates?.["pants-front"];
        if (!pantsUpdate || pantsUpdate.visible !== false) return option;
        return {
          ...option,
          updates: {
            ...option.updates,
            "pants-front": { ...pantsUpdate, visible: true },
          },
        };
      }),
    };
  });
  const groupsWithVisibleSixButtonPants = groupsWithVisibleSingleButtonPaint.map((group) => {
    if (group.id !== "double-button-count") return group;
    return {
      ...group,
      options: group.options.map((option) => {
        if (option.id !== "double-6-buttons") return option;
        const pantsUpdate = option.updates?.["pants-front"];
        if (!pantsUpdate || pantsUpdate.visible !== false) return option;
        return {
          ...option,
          updates: {
            ...option.updates,
            "pants-front": { ...pantsUpdate, visible: true },
          },
        };
      }),
    };
  });
  const shouldMigrateMandarinProductPockets = template.mandarinProductPocketGeometryMigration !== "front-to-product-v2";
  const nodeById = new Map(nodes.map((node) => [node.id, node]));
  const groupsWithMandarinProductPockets = groupsWithVisibleSixButtonPants.map((group) => {
    if (!shouldMigrateMandarinProductPockets) return group;
    if (group.id !== "coat-pocket-style") return group;
    return {
      ...group,
      options: group.options.map((option) => {
        const pocketLayouts = option.pocketLayouts || {};
        const mandarinLayout = pocketLayouts["coat-style:mandarin"];
        if (!mandarinLayout) return option;

        const nextMandarinLayout = { ...mandarinLayout };
        for (const [frontId, frontUpdate] of Object.entries(mandarinLayout)) {
          if (!frontId.startsWith("pocket-front-") || !frontUpdate.geometry) continue;
          const productId = frontId.replace("pocket-front-", "pocket-product-");
          const frontNode = nodeById.get(frontId);
          if (!frontNode || !nodeById.has(productId)) continue;
          const productUpdate = nextMandarinLayout[productId] || { type: "position" };
          nextMandarinLayout[productId] = {
            ...productUpdate,
            geometry: {
              x: frontUpdate.geometry.x ?? frontNode.x,
              y: frontUpdate.geometry.y ?? frontNode.y,
              width: frontUpdate.geometry.width ?? frontNode.width,
              height: frontUpdate.geometry.height ?? frontNode.height,
              ...(frontUpdate.geometry.rotation == null ? {} : { rotation: frontUpdate.geometry.rotation }),
            },
          };
        }
        return {
          ...option,
          pocketLayouts: { ...pocketLayouts, "coat-style:mandarin": nextMandarinLayout },
        };
      }),
    };
  });
  const singleBreastedShawlWidthImages = {
    "notch-3": "/customizer/notch-3.png",
    "single-breasted-shawl-standard": "/customizer/single-breasted-shawl-standard.png",
    "single-breasted-shawl-wide": "/customizer/single-breasted-shawl-wide.png",
  };
  const groupsWithSingleBreastedShawlWidthImages = groupsWithMandarinProductPockets.map((group) => {
    if (group.id !== "lapel-notch") return group;
    return {
      ...group,
      options: group.options.map((option) => {
        const image = singleBreastedShawlWidthImages[option.id];
        if (!image) return option;
        const updates = { ...(option.updates || {}) };
        for (const nodeId of ["coat-front", "coat-product"]) {
          if (updates[nodeId]) updates[nodeId] = { ...updates[nodeId], image };
        }
        return { ...option, updates };
      }),
    };
  });
  const notchWidthImages = {
    "lapel-notch": {
      "single-breasted-notch-slim": "/customizer/single-breasted-notch-slim.png",
      "notch-2": "/customizer/single-breasted-notch-standard.png",
      "single-breasted-notch-wide": "/customizer/single-breasted-notch-wide.png",
    },
    "lapel-shawl": {
      "shawl-7": "/customizer/double-breasted-notch-slim.png",
      "double-breasted-notch-standard": "/customizer/double-breasted-notch-standard.png",
      "double-breasted-notch-wide": "/customizer/double-breasted-notch-wide.png",
    },
  };
  const groupsWithNotchWidthImages = groupsWithSingleBreastedShawlWidthImages.map((group) => {
    const groupWidthImages = notchWidthImages[group.id];
    if (!groupWidthImages) return group;
    const standardOptionId = group.id === "lapel-notch" ? "notch-2" : "double-breasted-notch-standard";
    const standardOption = group.options.find((option) => option.id === standardOptionId);
    return {
      ...group,
      options: group.options.map((option) => {
        const image = groupWidthImages[option.id];
        if (!image) return option;
        const updates = { ...(option.updates || {}) };
        for (const nodeId of ["coat-front", "coat-product"]) {
          const referenceUpdate = standardOption?.updates?.[nodeId];
          const currentUpdate = updates[nodeId];
          if (currentUpdate) {
            updates[nodeId] = {
              ...currentUpdate,
              image,
              ...(referenceUpdate?.geometry && {
                geometry: { ...referenceUpdate.geometry, ...(currentUpdate.geometry || {}) },
              }),
            };
          } else if (referenceUpdate) {
            updates[nodeId] = { ...referenceUpdate, image };
          }
        }
        return { ...option, updates };
      }),
    };
  });
  const sectionsWithBackStyleAfterPockets = (() => {
    const ordered = sectionsWithPockets.filter((section) => section.id !== "back-coat-customization");
    const pocketIndex = ordered.findIndex((section) => section.id === SUIT_POCKET_SECTION.id);
    const backStyleSection = sectionsWithPockets.find((section) => section.id === "back-coat-customization");
    if (backStyleSection) ordered.splice(pocketIndex < 0 ? ordered.length : pocketIndex + 1, 0, backStyleSection);
    return ordered;
  })();
  return {
    ...template,
    notchLapelLayoutsMigration: "notch-1-to-remaining-v1",
    mandarinProductPocketGeometryMigration: "front-to-product-v2",
    nodes,
    sections: sectionsWithBackStyleAfterPockets.some((section) => section.id === SUIT_WAISTCOAT_SECTION.id)
      ? sectionsWithBackStyleAfterPockets
      : [...sectionsWithBackStyleAfterPockets, JSON.parse(JSON.stringify(SUIT_WAISTCOAT_SECTION))],
    groups: groupsWithNotchWidthImages,
  };
}
export const PRODUCT_VIEW_DEFAULTS = {
  scale: 1.25,   // size of the coat in the product view (1 = same size as front view)
  centerX: 500,  // where the coat centre lands on the 1000 x 1400 canvas
  centerY: 600,
};

const round = (v) => Math.round(v * 10) / 10;

 const toProductId = (id) =>
  id === "coat-front" ? "coat-product" : id.includes("-front-") ? id.replace("-front-", "-product-") : null;

 function alignProductViewToFront(template, options = {}) {
  const { scale: s, centerX, centerY } = { ...PRODUCT_VIEW_DEFAULTS, ...options };
  const t = JSON.parse(JSON.stringify(template)); // never mutate the original
  const byId = new Map(t.nodes.map((n) => [n.id, n]));
  const frontCoat = byId.get("coat-front");
  const productCoat = byId.get("coat-product");
  if (!frontCoat || !productCoat) return t; // nothing to align

  const rx = frontCoat.x + frontCoat.width / 2;
  const ry = frontCoat.y + frontCoat.height / 2;
  const X = (x) => round(centerX + (x - rx) * s);
  const Y = (y) => round(centerY + (y - ry) * s);
  const oldBox = { x: productCoat.x, y: productCoat.y, w: productCoat.width, h: productCoat.height };

  // 1) base nodes: product twin copies the front node, transformed
  for (const f of t.nodes) {
    const pid = toProductId(f.id);
    const p = pid && byId.get(pid);
    if (!p) continue;
    p.x = X(f.x); p.y = Y(f.y);
    p.width = round(f.width * s); p.height = round(f.height * s);
    p.rotation = f.rotation || 0;
    p.visible = f.visible;
    p.image = f.image;
  }

  // 2) lining layers: keep their position inside the coat box (fractions), follow the new coat box
  for (const n of t.nodes) {
    if (n.view !== "product" || !n.id.startsWith("coat-product-")) continue;
    const u = (n.x - oldBox.x) / oldBox.w, v = (n.y - oldBox.y) / oldBox.h;
    n.x = round(productCoat.x + u * productCoat.width);
    n.y = round(productCoat.y + v * productCoat.height);
    n.width = round((n.width / oldBox.w) * productCoat.width);
    n.height = round((n.height / oldBox.h) * productCoat.height);
  }

  // 3) every option update / buttonLayout / pocketLayout: product twin = transformed front entry
  const tx = (u) => {
    const o = { ...u };
    if (u.geometry) {
      const G = u.geometry, g = {};
      if ("x" in G) g.x = X(G.x);
      if ("y" in G) g.y = Y(G.y);
      if ("width" in G) g.width = round(G.width * s);
      if ("height" in G) g.height = round(G.height * s);
      if ("rotation" in G) g.rotation = G.rotation;
      o.geometry = g;
    }
    return o;
  };
  const mirror = (map) => {
    for (const [id, u] of Object.entries(map || {})) {
      const pid = toProductId(id);
      if (pid && byId.has(pid)) map[pid] = tx(u);
    }
  };
  for (const g of t.groups || []) {
    for (const o of g.options || []) {
      mirror(o.updates);
      Object.values(o.buttonLayouts || {}).forEach(mirror);
      Object.values(o.paintLayouts || {}).forEach(mirror);
      Object.values(o.pocketLayouts || {}).forEach(mirror);
    }
  }
  return t;
}


export function suitTemplate(productId) {
return {
  "productId": "custom-suit",
  "canvas": {
    "width": 1000,
    "height": 1400
  },
  "baseImage": "",
  "defaultFabricId": "",
  "fabrics": [],
  "sections": [
    {
      "id": "fabric",
      "title": "Suit Fabric",
      "kind": "fabric",
      "views": [
        "product",
        "front"
      ]
    },
    {
      "id": "inside-fabric",
      "title": "Internal lining",
      "kind": "node-fabric",
      "nodeIds": [
        "coat-product-middle",
        "coat-product-bottom"
      ],
      "views": [
        "product"
      ]
    },
    {
      "id": "coat-customization",
      "title": "Coat Customization",
      "groupIds": [
        "coat-style",
        "lapel-shawl",
        "lapel-notch",
        "single-button-count",
        "double-button-count"
      ],
      "views": [
        "front",
        "product"
      ]
    },
    {
      "id": "paint-customization",
      "title": "Paint Design",
      "groupIds": [
        "paint-style"
      ],
      "views": [
        "paint"
      ]
    },
    {
      "id": "waistcoat-customization",
      "title": "Waistcoat Style",
      "groupIds": [
        "waistcoat-style"
      ],
      "views": [
        "waistcoat"
      ]
    },
    {
      "id": "pocket-customization",
      "title": "Pockets",
      "groupIds": [
        "coat-pocket-style"
      ],
      "views": [
        "front",
        "product"
      ]
    },
    {
      "id": "back-coat-customization",
      "title": "Back Style",
      "groupIds": [
        "back-coat-style"
      ],
      "views": [
        "product",
        "front",
        "back"
      ]
    }
  ],
  "nodes": [
    {
      "id": "model-base",
      "name": "Male Model",
      "image": "/customizer/model-base.png",
      "x": 23,
      "y": 8,
      "width": 963,
      "height": 1384,
      "rotation": 0,
      "visible": true,
      "zIndex": 0,
      "locked": true,
      "fabric": null,
      "view": "front",
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "shirt-base",
      "name": "Inner Shirt",
      "image": "/customizer/shirt-base.png",
      "x": 401,
      "y": 204,
      "width": 200,
      "height": 312,
      "rotation": 0,
      "visible": true,
      "zIndex": 1,
      "locked": false,
      "fabric": null,
      "view": "front",
      "useVariants": false,
      "imageVariants": [],
      "variantTitle": "",
      "crop": {
        "x": 39.03134337857239,
        "y": 10.133408788937553,
        "w": 20.940157898470886,
        "h": 23.607095953693225
      }
    },
    {
      "id": "coat-front",
      "name": "Suit Coat",
      "image": "/customizer/coat-shawl.png",
      "x": 266,
      "y": 199,
      "width": 476,
      "height": 588,
      "rotation": 0,
      "visible": true,
      "zIndex": 3,
      "locked": true,
      "fabric": "main",
      "view": "front",
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "button-front-single-1",
      "name": "Single Breasted Button 1",
      "image": "/customizer/suit-button.svg",
      "x": 492,
      "y": 496,
      "width": 18,
      "height": 23,
      "rotation": 0,
      "visible": true,
      "zIndex": 3,
      "locked": false,
      "fabric": null,
      "view": "front",
      "svgButton": true,
      "buttonStyle": "single",
      "buttonSlot": 1,
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "button-front-single-2",
      "name": "Single Breasted Button 2",
      "image": "/customizer/suit-button.svg",
      "x": 492,
      "y": 560,
      "width": 18,
      "height": 23,
      "rotation": 0,
      "visible": true,
      "zIndex": 3,
      "locked": false,
      "fabric": null,
      "view": "front",
      "svgButton": true,
      "buttonStyle": "single",
      "buttonSlot": 2,
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "button-front-double-1",
      "name": "Double Breasted Button 1",
      "image": "/customizer/suit-button.svg",
      "x": 460,
      "y": 558,
      "width": 18,
      "height": 23,
      "rotation": 0,
      "visible": true,
      "zIndex": 3,
      "locked": false,
      "fabric": null,
      "view": "front",
      "svgButton": true,
      "buttonStyle": "double",
      "buttonSlot": 1,
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "button-front-double-2",
      "name": "Double Breasted Button 2",
      "image": "/customizer/suit-button.svg",
      "x": 530,
      "y": 559,
      "width": 18,
      "height": 23,
      "rotation": 0,
      "visible": true,
      "zIndex": 3,
      "locked": false,
      "fabric": null,
      "view": "front",
      "svgButton": true,
      "buttonStyle": "double",
      "buttonSlot": 2,
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "button-front-double-3",
      "name": "Double Breasted Button 3",
      "image": "/customizer/suit-button.svg",
      "x": 449,
      "y": 583,
      "width": 18,
      "height": 23,
      "rotation": 0,
      "visible": true,
      "zIndex": 3,
      "locked": false,
      "fabric": null,
      "view": "front",
      "svgButton": true,
      "buttonStyle": "double",
      "buttonSlot": 3,
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "button-front-double-4",
      "name": "Double Breasted Button 4",
      "image": "/customizer/suit-button.svg",
      "x": 526,
      "y": 583,
      "width": 18,
      "height": 23,
      "rotation": 0,
      "visible": true,
      "zIndex": 3,
      "locked": false,
      "fabric": null,
      "view": "front",
      "svgButton": true,
      "buttonStyle": "double",
      "buttonSlot": 4,
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "button-front-double-5",
      "name": "Double Breasted Button 5",
      "image": "/customizer/suit-button.svg",
      "x": 449,
      "y": 491,
      "width": 18,
      "height": 23,
      "rotation": 0,
      "visible": true,
      "zIndex": 4,
      "locked": false,
      "fabric": null,
      "view": "front",
      "svgButton": true,
      "buttonStyle": "double",
      "buttonSlot": 5,
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "button-front-double-6",
      "name": "Double Breasted Button 6",
      "image": "/customizer/suit-button.svg",
      "x": 526,
      "y": 491,
      "width": 18,
      "height": 23,
      "rotation": 0,
      "visible": true,
      "zIndex": 4,
      "locked": false,
      "fabric": null,
      "view": "front",
      "svgButton": true,
      "buttonStyle": "double",
      "buttonSlot": 6,
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "model-back",
      "name": "Male Model Back",
      "image": "/customizer/model-back.png",
      "x": 23,
      "y": 8,
      "width": 955,
      "height": 1386,
      "rotation": 0,
      "visible": true,
      "zIndex": 0,
      "locked": true,
      "fabric": null,
      "view": "back",
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "coat-back",
      "name": "Suit Coat Back",
      "image": "/customizer/suit-coat-back.png",
      "x": 262,
      "y": 200,
      "width": 485,
      "height": 568,
      "rotation": 0,
      "visible": true,
      "zIndex": 1,
      "locked": false,
      "fabric": "main",
      "view": "back",
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "coat-back-2",
      "name": "Suit Coat Back 2",
      "image": "/customizer/suit-coat-back2.png",
      "x": 262,
      "y": 190,
      "width": 487,
      "height": 569,
      "rotation": 0,
      "visible": false,
      "zIndex": 2,
      "locked": true,
      "fabric": "main",
      "view": "back",
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "coat-product",
      "name": "Suit Coat Flat",
      "image": "/customizer/coat-shawl.png",
      "x": 202.5,
      "y": 232.5,
      "width": 595,
      "height": 735,
      "rotation": 0,
      "visible": true,
      "zIndex": 1,
      "locked": true,
      "fabric": "main",
      "view": "product",
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "coat-product-middle",
      "name": "Middle Coat Layer",
      "image": "/customizer/coat-middle.png",
      "x": 356.2,
      "y": 309.3,
      "width": 278.7,
      "height": 387.9,
      "rotation": 0,
      "visible": true,
      "zIndex": 0,
      "locked": false,
      "fabric": "main",
      "view": "product",
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "coat-product-bottom",
      "name": "Bottom Coat Layer",
      "image": "/customizer/coat-bottom.png",
      "x": 381,
      "y": 668,
      "width": 219.2,
      "height": 256.4,
      "rotation": 0,
      "visible": true,
      "zIndex": 0,
      "locked": false,
      "fabric": "main",
      "view": "product",
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "button-product-single-1",
      "name": "Single Breasted Button 1 - Product",
      "image": "/customizer/suit-button.svg",
      "x": 485,
      "y": 603.8,
      "width": 22.5,
      "height": 28.8,
      "rotation": 0,
      "visible": true,
      "zIndex": 2,
      "locked": false,
      "fabric": null,
      "view": "product",
      "svgButton": true,
      "buttonStyle": "single",
      "buttonSlot": 1,
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "button-product-single-2",
      "name": "Single Breasted Button 2 - Product",
      "image": "/customizer/suit-button.svg",
      "x": 485,
      "y": 683.8,
      "width": 22.5,
      "height": 28.8,
      "rotation": 0,
      "visible": true,
      "zIndex": 2,
      "locked": false,
      "fabric": null,
      "view": "product",
      "svgButton": true,
      "buttonStyle": "single",
      "buttonSlot": 2,
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "button-product-double-1",
      "name": "Double Breasted Button 1 - Product",
      "image": "/customizer/suit-button.svg",
      "x": 445,
      "y": 681.3,
      "width": 22.5,
      "height": 28.8,
      "rotation": 0,
      "visible": true,
      "zIndex": 2,
      "locked": false,
      "fabric": null,
      "view": "product",
      "svgButton": true,
      "buttonStyle": "double",
      "buttonSlot": 1,
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "button-product-double-2",
      "name": "Double Breasted Button 2 - Product",
      "image": "/customizer/suit-button.svg",
      "x": 532.5,
      "y": 682.5,
      "width": 22.5,
      "height": 28.8,
      "rotation": 0,
      "visible": true,
      "zIndex": 2,
      "locked": false,
      "fabric": null,
      "view": "product",
      "svgButton": true,
      "buttonStyle": "double",
      "buttonSlot": 2,
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "button-product-double-3",
      "name": "Double Breasted Button 3 - Product",
      "image": "/customizer/suit-button.svg",
      "x": 431.3,
      "y": 712.5,
      "width": 22.5,
      "height": 28.8,
      "rotation": 0,
      "visible": true,
      "zIndex": 2,
      "locked": false,
      "fabric": null,
      "view": "product",
      "svgButton": true,
      "buttonStyle": "double",
      "buttonSlot": 3,
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "button-product-double-4",
      "name": "Double Breasted Button 4 - Product",
      "image": "/customizer/suit-button.svg",
      "x": 527.5,
      "y": 712.5,
      "width": 22.5,
      "height": 28.8,
      "rotation": 0,
      "visible": true,
      "zIndex": 2,
      "locked": false,
      "fabric": null,
      "view": "product",
      "svgButton": true,
      "buttonStyle": "double",
      "buttonSlot": 4,
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "button-product-double-5",
      "name": "Double Breasted Button 5 - Product",
      "image": "/customizer/suit-button.svg",
      "x": 431.3,
      "y": 597.5,
      "width": 22.5,
      "height": 28.8,
      "rotation": 0,
      "visible": true,
      "zIndex": 3,
      "locked": false,
      "fabric": null,
      "view": "product",
      "svgButton": true,
      "buttonStyle": "double",
      "buttonSlot": 5,
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "button-product-double-6",
      "name": "Double Breasted Button 6 - Product",
      "image": "/customizer/suit-button.svg",
      "x": 527.5,
      "y": 597.5,
      "width": 22.5,
      "height": 28.8,
      "rotation": 0,
      "visible": true,
      "zIndex": 3,
      "locked": false,
      "fabric": null,
      "view": "product",
      "svgButton": true,
      "buttonStyle": "double",
      "buttonSlot": 6,
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "paint-model-front",
      "name": "Front Paint Image",
      "image": "/customizer/pant-front1.png",
      "x": 305,
      "y": 590,
      "width": 390,
      "height": 700,
      "rotation": 0,
      "visible": true,
      "zIndex": 1,
      "locked": false,
      "fabric": "main",
      "view": "paint",
      "paintSide": "front",
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "paint-model-back",
      "name": "Back Paint Image",
      "image": "/customizer/pant-back1.png",
      "x": 277,
      "y": 593,
      "width": 470,
      "height": 757,
      "rotation": 0,
      "visible": true,
      "zIndex": 1,
      "locked": false,
      "fabric": "main",
      "view": "paint",
      "paintSide": "back",
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "paint-base-front",
      "name": "Paint Front Model Base",
      "image": "/customizer/model-base.png",
      "x": 23,
      "y": 8,
      "width": 955,
      "height": 1374,
      "rotation": 0,
      "visible": true,
      "zIndex": 0,
      "locked": false,
      "fabric": null,
      "view": "paint",
      "paintSide": "front",
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "paint-base-back",
      "name": "Paint Back Model Base",
      "image": "/customizer/model-back.png",
      "x": 23,
      "y": 8,
      "width": 961,
      "height": 1392,
      "rotation": 0,
      "visible": true,
      "zIndex": 0,
      "locked": true,
      "fabric": null,
      "view": "paint",
      "paintSide": "back",
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "waistcoat-model-base",
      "name": "Waistcoat Model",
      "image": "/customizer/model-base.png",
      "x": 23,
      "y": 8,
      "width": 934,
      "height": 1384,
      "rotation": 0,
      "visible": true,
      "zIndex": 0,
      "locked": false,
      "fabric": null,
      "view": "waistcoat",
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "waistcoat-shirt-base",
      "name": "Waistcoat Shirt Base",
      "image": "/customizer/shirt-base.png",
      "x": 12,
      "y": 63,
      "width": 959,
      "height": 1343,
      "rotation": 0,
      "visible": true,
      "zIndex": 1,
      "locked": true,
      "fabric": null,
      "view": "waistcoat",
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "waistcoat-single",
      "name": "Single Breasted Waistcoat",
      "image": "/customizer/waist-coat-single-bursted.png",
      "x": 337,
      "y": 227,
      "width": 297,
      "height": 539,
      "crop": {
        "type": "rect",
        "x": 0,
        "y": 0,
        "w": 100,
        "h": 100,
        "feather": 0
      },
      "rotation": 0,
      "visible": false,
      "zIndex": 2,
      "locked": false,
      "fabric": "main",
      "view": "waistcoat",
      "useVariants": false,
      "imageVariants": [],
      "useFabricTexture": true
    },
    {
      "id": "waistcoat-double",
      "name": "Double Breasted Waistcoat",
      "image": "/customizer/waist-coat-doouble-brusted.png",
      "x": 332,
      "y": 236,
      "width": 309,
      "height": 529,
      "crop": {
        "type": "rect",
        "x": 0,
        "y": 0,
        "w": 100,
        "h": 100,
        "feather": 0
      },
      "rotation": 0,
      "visible": false,
      "zIndex": 2,
      "locked": false,
      "fabric": "main",
      "view": "waistcoat",
      "useVariants": false,
      "imageVariants": [],
      "useFabricTexture": true
    },
    {
      "id": "pocket-front-left-1",
      "name": "Left Pocket 1 - Front View",
      "image": "/customizer/with-flap-left.png",
      "x": 606,
      "y": 547,
      "width": 88,
      "height": 46,
      "rotation": 0,
      "visible": false,
      "zIndex": 5,
      "locked": false,
      "fabric": "main",
      "view": "front",
      "pocketLayer": true,
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "pocket-front-left-2",
      "name": "Left Pocket 2 - Front View",
      "image": "/customizer/with-flap-left.png",
      "x": 606,
      "y": 493,
      "width": 88,
      "height": 46,
      "rotation": 0,
      "visible": false,
      "zIndex": 5,
      "locked": false,
      "fabric": "main",
      "view": "front",
      "pocketLayer": true,
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "pocket-front-right-1",
      "name": "Right Pocket - Front View",
      "image": "/customizer/with-flap-right.png",
      "x": 326,
      "y": 547,
      "width": 88,
      "height": 46,
      "rotation": 0,
      "visible": false,
      "zIndex": 5,
      "locked": false,
      "fabric": "main",
      "view": "front",
      "pocketLayer": true,
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "pocket-product-left-1",
      "name": "Left Pocket 1 - Product View",
      "image": "/customizer/with-flap-left.png",
      "x": 627.5,
      "y": 667.5,
      "width": 110,
      "height": 57.5,
      "rotation": 0,
      "visible": false,
      "zIndex": 4,
      "locked": false,
      "fabric": "main",
      "view": "product",
      "pocketLayer": true,
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "pocket-product-left-2",
      "name": "Left Pocket 2 - Product View",
      "image": "/customizer/with-flap-left.png",
      "x": 627.5,
      "y": 600,
      "width": 110,
      "height": 57.5,
      "rotation": 0,
      "visible": false,
      "zIndex": 4,
      "locked": false,
      "fabric": "main",
      "view": "product",
      "pocketLayer": true,
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "pocket-product-right-1",
      "name": "Right Pocket - Product View",
      "image": "/customizer/with-flap-right.png",
      "x": 277.5,
      "y": 667.5,
      "width": 110,
      "height": 57.5,
      "rotation": 0,
      "visible": false,
      "zIndex": 4,
      "locked": false,
      "fabric": "main",
      "view": "product",
      "pocketLayer": true,
      "useVariants": false,
      "imageVariants": []
    },
    {
      "id": "pants-front",
      "name": "Front View Pants",
      "image": "/customizer/pant-front1.png",
      "x": 308,
      "y": 591,
      "width": 384,
      "height": 697,
      "rotation": 0,
      "visible": true,
      "zIndex": 1.5,
      "locked": false,
      "fabric": "main",
      "view": "front",
      "useVariants": false,
      "imageVariants": [],
      "useFabricTexture": true
    },
    {
      "id": "pants-back",
      "name": "Back View Pants",
      "image": "/customizer/pant-back1.png",
      "x": 284,
      "y": 633,
      "width": 452,
      "height": 697,
      "rotation": 0,
      "visible": true,
      "zIndex": 1.5,
      "locked": false,
      "fabric": "main",
      "view": "back",
      "useVariants": false,
      "imageVariants": [],
      "useFabricTexture": true
    },
    {
      "id": "pants-waistcoat",
      "name": "Waistcoat View Pants",
      "image": "/customizer/pant-front1.png",
      "x": 305,
      "y": 609,
      "width": 369,
      "height": 697,
      "rotation": 0,
      "visible": true,
      "zIndex": 1.5,
      "locked": false,
      "fabric": "main",
      "view": "waistcoat",
      "useVariants": false,
      "imageVariants": [],
      "useFabricTexture": true
    },
    {
      "id": "product-pant",
      "name": "Product View Pants",
      "image": "/customizer/product-pant.png",
      "x": 150,
      "y": 1000,
      "width": 700,
      "height": 320,
      "rotation": 0,
      "visible": true,
      "zIndex": 1,
      "locked": true,
      "fabric": "main",
      "view": "product",
      "useFabricTexture": true,
      "useVariants": false,
      "imageVariants": []
    }
  ],
  "groups": [
    {
      "id": "coat-style",
      "name": "Coat Style",
      "defaultOptionId": "shawl",
      "options": [
        {
          "id": "shawl",
          "groupId": "coat-style",
          "name": "Shawl Style",
          "priceDelta": 0,
          "updates": {
            "coat-front": {
              "type": "both",
              "image": "/customizer/coat-shawl.png",
              "geometry": {
                "x": 262,
                "width": 478,
                "height": 599
              }
            },
            "coat-product": {
              "type": "both",
              "image": "/customizer/coat-shawl.png",
              "geometry": {
                "x": 197.5,
                "width": 597.5,
                "height": 748.8
              }
            }
          }
        },
        {
          "id": "notch",
          "groupId": "coat-style",
          "name": "Notch Style",
          "priceDelta": 0,
          "updates": {
            "coat-front": {
              "type": "both",
              "image": "/customizer/coat-notch.png",
              "geometry": {
                "x": 263,
                "y": 221,
                "width": 473,
                "height": 567
              }
            },
            "coat-product": {
              "type": "both",
              "image": "/customizer/coat-notch.png",
              "geometry": {
                "x": 198.8,
                "y": 260,
                "width": 591.3,
                "height": 708.8
              }
            },
            "button-front-single-1": {
              "type": "position",
              "geometry": {
                "x": 495,
                "y": 512,
                "width": 18,
                "height": 23
              }
            },
            "button-product-single-1": {
              "type": "position",
              "geometry": {
                "x": 488.8,
                "y": 623.8,
                "width": 22.5,
                "height": 28.8
              }
            }
          }
        },
        {
          "id": "mandarin",
          "groupId": "coat-style",
          "name": "Mandarin Style",
          "priceDelta": 0,
          "updates": {
            "coat-product": {
              "type": "both",
              "image": "/customizer/coat-mandarin.png",
              "geometry": {
                "x": 210,
                "y": 243.8,
                "width": 580,
                "height": 693.8
              }
            },
            "coat-front": {
              "type": "both",
              "image": "/customizer/coat-mandarin.png",
              "geometry": {
                "x": 272,
                "y": 208,
                "width": 464,
                "height": 555
              }
            },
            "coat-product-bottom": {
              "type": "position",
              "geometry": {
                "x": 382,
                "y": 659
              }
            }
          }
        }
      ]
    },
    {
      "id": "lapel-shawl",
      "name": "Shawl Lapels",
      "defaultOptionId": "shawl-1",
      "dependsOn": "shawl",
      "options": [
        {
          "id": "shawl-1",
          "groupId": "lapel-shawl",
          "name": "Shawl Lapel 1",
          "priceDelta": 0,
          "updates": {
            "coat-product": {
              "type": "both",
              "image": "/customizer/shawl-1.png",
              "geometry": {
                "x": 196.3,
                "y": 237.5
              }
            },
            "button-front-double-2": {
              "type": "position",
              "geometry": {
                "width": 18,
                "height": 23
              }
            },
            "button-front-double-1": {
              "type": "position",
              "geometry": {
                "x": 439,
                "y": 547,
                "width": 18,
                "height": 23
              }
            },
            "pocket-front-right-1": {
              "type": "position",
              "geometry": {
                "x": 337,
                "y": 599
              }
            },
            "coat-front": {
              "type": "both",
              "image": "/customizer/shawl-1.png",
              "geometry": {
                "x": 261,
                "y": 203
              }
            },
            "button-product-double-2": {
              "type": "position",
              "geometry": {
                "width": 22.5,
                "height": 28.8
              }
            },
            "button-product-double-1": {
              "type": "position",
              "geometry": {
                "x": 418.8,
                "y": 667.5,
                "width": 22.5,
                "height": 28.8
              }
            },
            "pocket-product-right-1": {
              "type": "position",
              "geometry": {
                "x": 291.3,
                "y": 732.5
              }
            }
          },
          "buttonLayouts": {
            "double-2-buttons": {
              "button-front-double-1": {
                "type": "position",
                "geometry": {
                  "x": 456,
                  "y": 562
                }
              },
              "button-front-double-2": {
                "type": "position",
                "geometry": {
                  "x": 532,
                  "y": 560
                }
              },
              "button-product-double-1": {
                "type": "position",
                "geometry": {
                  "x": 440,
                  "y": 686.3
                }
              },
              "button-product-double-2": {
                "type": "position",
                "geometry": {
                  "x": 535,
                  "y": 683.8
                }
              }
            },
            "double-4-buttons": {
              "button-front-double-1": {
                "type": "position",
                "geometry": {
                  "x": 456,
                  "y": 561
                }
              },
              "button-front-double-2": {
                "type": "position",
                "geometry": {
                  "x": 532,
                  "y": 560
                }
              },
              "button-front-double-3": {
                "type": "position",
                "geometry": {
                  "x": 456,
                  "y": 622,
                  "height": 23
                }
              },
              "button-front-double-4": {
                "type": "position",
                "geometry": {
                  "x": 533,
                  "y": 621,
                  "height": 23
                }
              },
              "button-product-double-1": {
                "type": "position",
                "geometry": {
                  "x": 440,
                  "y": 685
                }
              },
              "button-product-double-2": {
                "type": "position",
                "geometry": {
                  "x": 535,
                  "y": 683.8
                }
              },
              "button-product-double-3": {
                "type": "position",
                "geometry": {
                  "x": 440,
                  "y": 761.3,
                  "height": 28.8
                }
              },
              "button-product-double-4": {
                "type": "position",
                "geometry": {
                  "x": 536.3,
                  "y": 760,
                  "height": 28.8
                }
              }
            },
            "double-6-buttons": {
              "button-front-double-1": {
                "type": "position",
                "geometry": {
                  "x": 455,
                  "y": 563,
                  "width": 18,
                  "height": 23
                }
              },
              "button-front-double-2": {
                "type": "position",
                "geometry": {
                  "x": 529,
                  "y": 558,
                  "width": 18,
                  "height": 23
                }
              },
              "button-front-double-3": {
                "type": "position",
                "geometry": {
                  "x": 457,
                  "y": 620,
                  "width": 18,
                  "height": 23
                }
              },
              "button-front-double-4": {
                "type": "position",
                "geometry": {
                  "x": 530,
                  "y": 620,
                  "width": 18,
                  "height": 23
                }
              },
              "button-front-double-5": {
                "type": "position",
                "geometry": {
                  "x": 433,
                  "y": 462,
                  "height": 23
                }
              },
              "button-front-double-6": {
                "type": "position",
                "geometry": {
                  "x": 542,
                  "y": 461,
                  "height": 23
                }
              },
              "button-product-double-1": {
                "type": "position",
                "geometry": {
                  "x": 438.8,
                  "y": 687.5,
                  "width": 22.5,
                  "height": 28.8
                }
              },
              "button-product-double-2": {
                "type": "position",
                "geometry": {
                  "x": 531.3,
                  "y": 681.3,
                  "width": 22.5,
                  "height": 28.8
                }
              },
              "button-product-double-3": {
                "type": "position",
                "geometry": {
                  "x": 441.3,
                  "y": 758.8,
                  "width": 22.5,
                  "height": 28.8
                }
              },
              "button-product-double-4": {
                "type": "position",
                "geometry": {
                  "x": 532.5,
                  "y": 758.8,
                  "width": 22.5,
                  "height": 28.8
                }
              },
              "button-product-double-5": {
                "type": "position",
                "geometry": {
                  "x": 411.3,
                  "y": 561.3,
                  "height": 28.8
                }
              },
              "button-product-double-6": {
                "type": "position",
                "geometry": {
                  "x": 547.5,
                  "y": 560,
                  "height": 28.8
                }
              }
            }
          },
          "lockedNodeIds": [
            "coat-front"
          ],
          "paintLayouts": {
            "paint-style-2": {
              "pants-front": {
                "type": "position",
                "geometry": {
                  "x": 315,
                  "y": 630,
                  "width": 401,
                  "height": 683
                }
              }
            },
            "paint-style-1": {
              "pants-front": {
                "type": "position",
                "geometry": {
                  "x": 316,
                  "y": 602,
                  "width": 375,
                  "height": 696
                },
                "zIndex": 2
              }
            }
          }
        },
        {
          "id": "shawl-2",
          "groupId": "lapel-shawl",
          "name": "Shawl Lapel 2",
          "priceDelta": 0,
          "updates": {
            "coat-product": {
              "type": "both",
              "image": "/customizer/shawl-2.png",
              "geometry": {
                "x": 208.8,
                "y": 238.8,
                "width": 578.8,
                "height": 718.8
              }
            },
            "pocket-front-right-1": {
              "type": "position",
              "geometry": {
                "y": 599
              }
            },
            "pocket-product-right-1": {
              "type": "position",
              "geometry": {
                "y": 732.5
              }
            },
            "coat-front": {
              "type": "both",
              "image": "/customizer/shawl-2.png",
              "geometry": {
                "x": 271,
                "y": 204,
                "width": 463,
                "height": 575
              }
            }
          },
          "buttonLayouts": {
            "double-2-buttons": {
              "button-front-double-1": {
                "type": "position",
                "geometry": {
                  "y": 548,
                  "height": 23
                }
              },
              "button-front-double-2": {
                "type": "position",
                "geometry": {
                  "x": 534,
                  "y": 549,
                  "height": 23
                }
              },
              "button-product-double-1": {
                "type": "position",
                "geometry": {
                  "y": 668.8,
                  "height": 28.8
                }
              },
              "button-product-double-2": {
                "type": "position",
                "geometry": {
                  "x": 537.5,
                  "y": 670,
                  "height": 28.8
                }
              }
            },
            "double-4-buttons": {
              "button-front-double-1": {
                "type": "position",
                "geometry": {
                  "y": 548,
                  "height": 23
                }
              },
              "button-front-double-2": {
                "type": "position",
                "geometry": {
                  "x": 535,
                  "y": 548,
                  "height": 23
                }
              },
              "button-front-double-3": {
                "type": "position",
                "geometry": {
                  "x": 460,
                  "y": 622,
                  "height": 23
                }
              },
              "button-front-double-4": {
                "type": "position",
                "geometry": {
                  "x": 537,
                  "y": 621,
                  "height": 23
                }
              },
              "button-product-double-1": {
                "type": "position",
                "geometry": {
                  "y": 668.8,
                  "height": 28.8
                }
              },
              "button-product-double-2": {
                "type": "position",
                "geometry": {
                  "x": 538.8,
                  "y": 668.8,
                  "height": 28.8
                }
              },
              "button-product-double-3": {
                "type": "position",
                "geometry": {
                  "x": 445,
                  "y": 761.3,
                  "height": 28.8
                }
              },
              "button-product-double-4": {
                "type": "position",
                "geometry": {
                  "x": 541.3,
                  "y": 760,
                  "height": 28.8
                }
              }
            },
            "double-6-buttons": {
              "button-front-double-1": {
                "type": "position",
                "geometry": {
                  "y": 548,
                  "height": 23
                }
              },
              "button-front-double-2": {
                "type": "position",
                "geometry": {
                  "x": 534,
                  "y": 548,
                  "height": 23
                }
              },
              "button-front-double-3": {
                "type": "position",
                "geometry": {
                  "x": 460,
                  "y": 631,
                  "height": 23
                }
              },
              "button-front-double-4": {
                "type": "position",
                "geometry": {
                  "x": 539,
                  "y": 629,
                  "height": 23
                }
              },
              "button-front-double-5": {
                "type": "position",
                "geometry": {
                  "x": 436,
                  "y": 455,
                  "height": 23
                }
              },
              "button-front-double-6": {
                "type": "position",
                "geometry": {
                  "x": 553,
                  "y": 453,
                  "height": 23
                }
              },
              "button-product-double-1": {
                "type": "position",
                "geometry": {
                  "y": 668.8,
                  "height": 28.8
                }
              },
              "button-product-double-2": {
                "type": "position",
                "geometry": {
                  "x": 537.5,
                  "y": 668.8,
                  "height": 28.8
                }
              },
              "button-product-double-3": {
                "type": "position",
                "geometry": {
                  "x": 445,
                  "y": 772.5,
                  "height": 28.8
                }
              },
              "button-product-double-4": {
                "type": "position",
                "geometry": {
                  "x": 543.8,
                  "y": 770,
                  "height": 28.8
                }
              },
              "button-product-double-5": {
                "type": "position",
                "geometry": {
                  "x": 415,
                  "y": 552.5,
                  "height": 28.8
                }
              },
              "button-product-double-6": {
                "type": "position",
                "geometry": {
                  "x": 561.3,
                  "y": 550,
                  "height": 28.8
                }
              }
            }
          },
          "lockedNodeIds": [],
          "paintLayouts": {
            "paint-style-3": {
              "pants-front": {
                "type": "position",
                "geometry": {
                  "x": 319,
                  "y": 643,
                  "width": 369,
                  "height": 671
                }
              }
            },
            "paint-style-4": {
              "pants-front": {
                "type": "position",
                "geometry": {
                  "x": 346,
                  "width": 330,
                  "height": 711
                },
                "zIndex": 2
              }
            }
          }
        },
        {
          "id": "shawl-3",
          "groupId": "lapel-shawl",
          "name": "Shawl Lapel 3",
          "priceDelta": 0,
          "updates": {
            "coat-product": {
              "type": "both",
              "image": "/customizer/shawl-3.png",
              "geometry": {
                "x": 198.8,
                "y": 246.3,
                "width": 600,
                "height": 716.3
              }
            },
            "coat-front": {
              "type": "both",
              "image": "/customizer/shawl-3.png",
              "geometry": {
                "x": 263,
                "y": 210,
                "width": 480,
                "height": 573
              }
            }
          },
          "buttonLayouts": {
            "double-2-buttons": {
              "button-front-double-1": {
                "type": "position",
                "geometry": {
                  "x": 465,
                  "y": 571
                }
              },
              "button-front-double-2": {
                "type": "position",
                "geometry": {
                  "x": 533,
                  "y": 577,
                  "height": 23
                }
              },
              "button-product-double-1": {
                "type": "position",
                "geometry": {
                  "x": 451.3,
                  "y": 697.5
                }
              },
              "button-product-double-2": {
                "type": "position",
                "geometry": {
                  "x": 536.3,
                  "y": 705,
                  "height": 28.8
                }
              }
            },
            "double-4-buttons": {
              "button-front-double-1": {
                "type": "position",
                "geometry": {
                  "x": 466,
                  "y": 570
                }
              },
              "button-front-double-2": {
                "type": "position",
                "geometry": {
                  "x": 531,
                  "y": 579
                }
              },
              "button-front-double-3": {
                "type": "position",
                "geometry": {
                  "x": 465,
                  "y": 622
                }
              },
              "button-front-double-4": {
                "type": "position",
                "geometry": {
                  "x": 532,
                  "y": 625
                }
              },
              "button-product-double-1": {
                "type": "position",
                "geometry": {
                  "x": 452.5,
                  "y": 696.3
                }
              },
              "button-product-double-2": {
                "type": "position",
                "geometry": {
                  "x": 533.8,
                  "y": 707.5
                }
              },
              "button-product-double-3": {
                "type": "position",
                "geometry": {
                  "x": 451.3,
                  "y": 761.3
                }
              },
              "button-product-double-4": {
                "type": "position",
                "geometry": {
                  "x": 535,
                  "y": 765
                }
              }
            },
            "double-6-buttons": {
              "button-front-double-1": {
                "type": "position",
                "geometry": {
                  "x": 466,
                  "y": 570
                }
              },
              "button-front-double-2": {
                "type": "position",
                "geometry": {
                  "x": 532,
                  "y": 580
                }
              },
              "button-front-double-3": {
                "type": "position",
                "geometry": {
                  "x": 465,
                  "y": 629
                }
              },
              "button-front-double-4": {
                "type": "position",
                "geometry": {
                  "x": 533,
                  "y": 627,
                  "height": 24
                }
              },
              "button-front-double-5": {
                "type": "position",
                "geometry": {
                  "x": 423,
                  "y": 474
                }
              },
              "button-front-double-6": {
                "type": "position",
                "geometry": {
                  "x": 555,
                  "y": 470
                }
              },
              "button-product-double-1": {
                "type": "position",
                "geometry": {
                  "x": 452.5,
                  "y": 696.3
                }
              },
              "button-product-double-2": {
                "type": "position",
                "geometry": {
                  "x": 535,
                  "y": 708.8
                }
              },
              "button-product-double-3": {
                "type": "position",
                "geometry": {
                  "x": 451.3,
                  "y": 770
                }
              },
              "button-product-double-4": {
                "type": "position",
                "geometry": {
                  "x": 536.3,
                  "y": 767.5,
                  "height": 30
                }
              },
              "button-product-double-5": {
                "type": "position",
                "geometry": {
                  "x": 398.8,
                  "y": 576.3
                }
              },
              "button-product-double-6": {
                "type": "position",
                "geometry": {
                  "x": 563.8,
                  "y": 571.3
                }
              }
            }
          },
          "lockedNodeIds": [],
          "paintLayouts": {
            "paint-style-3": {
              "pants-front": {
                "type": "position",
                "geometry": {
                  "x": 323,
                  "y": 609,
                  "width": 362,
                  "height": 702
                }
              }
            }
          }
        },
        {
          "id": "shawl-4",
          "groupId": "lapel-shawl",
          "name": "Shawl Lapel 4",
          "priceDelta": 0,
          "updates": {
            "coat-front": {
              "type": "both",
              "image": "/customizer/shawl-4.png",
              "geometry": {
                "x": 263,
                "y": 214,
                "width": 482,
                "height": 563
              }
            },
            "coat-product": {
              "type": "both",
              "image": "/customizer/shawl-4.png",
              "geometry": {
                "x": 198.8,
                "y": 251.3,
                "width": 602.5,
                "height": 703.8
              }
            },
            "model-base": {
              "type": "position",
              "geometry": {
                "x": 24,
                "y": 12
              }
            }
          },
          "buttonLayouts": {
            "double-2-buttons": {
              "button-front-double-1": {
                "type": "position",
                "geometry": {
                  "x": 467,
                  "y": 573
                }
              },
              "button-front-double-2": {
                "type": "position",
                "geometry": {
                  "x": 531,
                  "y": 573
                }
              },
              "button-product-double-1": {
                "type": "position",
                "geometry": {
                  "x": 453.8,
                  "y": 700
                }
              },
              "button-product-double-2": {
                "type": "position",
                "geometry": {
                  "x": 533.8,
                  "y": 700
                }
              }
            },
            "double-4-buttons": {
              "button-front-double-1": {
                "type": "position",
                "geometry": {
                  "x": 466,
                  "y": 573
                }
              },
              "button-front-double-2": {
                "type": "position",
                "geometry": {
                  "x": 531,
                  "y": 572
                }
              },
              "button-front-double-3": {
                "type": "position",
                "geometry": {
                  "x": 466,
                  "y": 622
                }
              },
              "button-front-double-4": {
                "type": "position",
                "geometry": {
                  "x": 531,
                  "y": 621
                }
              },
              "button-product-double-1": {
                "type": "position",
                "geometry": {
                  "x": 452.5,
                  "y": 700
                }
              },
              "button-product-double-2": {
                "type": "position",
                "geometry": {
                  "x": 533.8,
                  "y": 698.8
                }
              },
              "button-product-double-3": {
                "type": "position",
                "geometry": {
                  "x": 452.5,
                  "y": 761.3
                }
              },
              "button-product-double-4": {
                "type": "position",
                "geometry": {
                  "x": 533.8,
                  "y": 760
                }
              }
            },
            "double-6-buttons": {
              "button-front-double-1": {
                "type": "position",
                "geometry": {
                  "x": 466,
                  "y": 573
                }
              },
              "button-front-double-2": {
                "type": "position",
                "geometry": {
                  "x": 530,
                  "y": 572
                }
              },
              "button-front-double-3": {
                "type": "position",
                "geometry": {
                  "x": 467,
                  "y": 629
                }
              },
              "button-front-double-4": {
                "type": "position",
                "geometry": {
                  "x": 532,
                  "y": 626
                }
              },
              "button-front-double-5": {
                "type": "position",
                "geometry": {
                  "x": 435,
                  "y": 482
                }
              },
              "button-front-double-6": {
                "type": "position",
                "geometry": {
                  "x": 550,
                  "y": 473
                }
              },
              "button-product-double-1": {
                "type": "position",
                "geometry": {
                  "x": 452.5,
                  "y": 700
                }
              },
              "button-product-double-2": {
                "type": "position",
                "geometry": {
                  "x": 532.5,
                  "y": 698.8
                }
              },
              "button-product-double-3": {
                "type": "position",
                "geometry": {
                  "x": 453.8,
                  "y": 770
                }
              },
              "button-product-double-4": {
                "type": "position",
                "geometry": {
                  "x": 535,
                  "y": 766.3
                }
              },
              "button-product-double-5": {
                "type": "position",
                "geometry": {
                  "x": 413.8,
                  "y": 586.3
                }
              },
              "button-product-double-6": {
                "type": "position",
                "geometry": {
                  "x": 557.5,
                  "y": 575
                }
              }
            }
          },
          "lockedNodeIds": [
            "coat-front"
          ],
          "paintLayouts": {
            "paint-style-1": {
              "pants-front": {
                "type": "position",
                "geometry": {
                  "x": 314,
                  "y": 602,
                  "width": 379,
                  "height": 707
                },
                "zIndex": 2
              }
            },
            "paint-style-3": {
              "pants-front": {
                "type": "position",
                "geometry": {
                  "x": 325,
                  "y": 630,
                  "width": 362
                }
              }
            },
            "paint-style-4": {
              "paint-model-front": {
                "type": "position",
                "geometry": {
                  "x": 343,
                  "width": 327,
                  "height": 708
                }
              }
            }
          }
        },
        {
          "id": "shawl-5",
          "groupId": "lapel-shawl",
          "name": "Shawl Lapel 5",
          "priceDelta": 0,
          "updates": {
            "coat-front": {
              "type": "both",
              "image": "/customizer/shawl-5.png",
              "geometry": {
                "x": 263,
                "y": 207,
                "width": 478,
                "height": 583
              }
            },
            "coat-product": {
              "type": "both",
              "image": "/customizer/shawl-5.png",
              "geometry": {
                "x": 198.8,
                "y": 242.5,
                "width": 597.5,
                "height": 728.8
              }
            },
            "pocket-front-left-1": {
              "type": "position",
              "geometry": {
                "x": 369
              }
            },
            "pocket-product-left-1": {
              "type": "position",
              "geometry": {
                "x": 331.3
              }
            }
          },
          "buttonLayouts": {
            "double-2-buttons": {
              "button-front-double-1": {
                "type": "position",
                "geometry": {
                  "x": 464,
                  "y": 569
                }
              },
              "button-front-double-2": {
                "type": "position",
                "geometry": {
                  "x": 529,
                  "y": 566
                }
              },
              "button-product-double-1": {
                "type": "position",
                "geometry": {
                  "x": 450,
                  "y": 695
                }
              },
              "button-product-double-2": {
                "type": "position",
                "geometry": {
                  "x": 531.3,
                  "y": 691.3
                }
              }
            },
            "double-4-buttons": {
              "button-front-double-1": {
                "type": "position",
                "geometry": {
                  "x": 465,
                  "y": 568
                }
              },
              "button-front-double-2": {
                "type": "position",
                "geometry": {
                  "x": 528,
                  "y": 565
                }
              },
              "button-front-double-3": {
                "type": "position",
                "geometry": {
                  "x": 464,
                  "y": 628
                }
              },
              "button-front-double-4": {
                "type": "position",
                "geometry": {
                  "x": 531,
                  "y": 626
                }
              },
              "button-product-double-1": {
                "type": "position",
                "geometry": {
                  "x": 451.3,
                  "y": 693.8
                }
              },
              "button-product-double-2": {
                "type": "position",
                "geometry": {
                  "x": 530,
                  "y": 690
                }
              },
              "button-product-double-3": {
                "type": "position",
                "geometry": {
                  "x": 450,
                  "y": 768.8
                }
              },
              "button-product-double-4": {
                "type": "position",
                "geometry": {
                  "x": 533.8,
                  "y": 766.3
                }
              }
            },
            "double-6-buttons": {
              "button-front-double-1": {
                "type": "position",
                "geometry": {
                  "x": 464,
                  "y": 569
                }
              },
              "button-front-double-2": {
                "type": "position",
                "geometry": {
                  "x": 529,
                  "y": 565
                }
              },
              "button-front-double-3": {
                "type": "position",
                "geometry": {
                  "x": 465,
                  "y": 624
                }
              },
              "button-front-double-4": {
                "type": "position",
                "geometry": {
                  "x": 530,
                  "y": 620
                }
              },
              "button-front-double-5": {
                "type": "position",
                "geometry": {
                  "x": 440,
                  "y": 462
                }
              },
              "button-front-double-6": {
                "type": "position",
                "geometry": {
                  "x": 544,
                  "y": 461
                }
              },
              "button-product-double-1": {
                "type": "position",
                "geometry": {
                  "x": 450,
                  "y": 695
                }
              },
              "button-product-double-2": {
                "type": "position",
                "geometry": {
                  "x": 531.3,
                  "y": 690
                }
              },
              "button-product-double-3": {
                "type": "position",
                "geometry": {
                  "x": 451.3,
                  "y": 763.8
                }
              },
              "button-product-double-4": {
                "type": "position",
                "geometry": {
                  "x": 532.5,
                  "y": 758.8
                }
              },
              "button-product-double-5": {
                "type": "position",
                "geometry": {
                  "x": 420,
                  "y": 561.3
                }
              },
              "button-product-double-6": {
                "type": "position",
                "geometry": {
                  "x": 550,
                  "y": 560
                }
              }
            }
          },
          "lockedNodeIds": [
            "coat-front"
          ],
          "paintLayouts": {
            "paint-style-3": {
              "pants-front": {
                "type": "position",
                "geometry": {
                  "x": 323,
                  "y": 631,
                  "width": 360
                }
              }
            }
          }
        },
        {
          "id": "shawl-6",
          "groupId": "lapel-shawl",
          "name": "Shawl Lapel 6",
          "priceDelta": 0,
          "updates": {
            "coat-product": {
              "type": "both",
              "image": "/customizer/shawl-6.png",
              "geometry": {
                "y": 232.5,
                "width": 598.8,
                "height": 720
              }
            },
            "coat-front": {
              "type": "both",
              "image": "/customizer/shawl-6.png",
              "geometry": {
                "y": 199,
                "width": 479,
                "height": 576
              }
            },
            "pocket-front-left-2": {
              "type": "position",
              "geometry": {
                "x": 383
              }
            },
            "pocket-product-left-2": {
              "type": "position",
              "geometry": {
                "x": 348.8
              }
            }
          },
          "buttonLayouts": {
            "double-2-buttons": {
              "button-front-double-1": {
                "type": "position",
                "geometry": {
                  "x": 459,
                  "y": 559
                }
              },
              "button-front-double-2": {
                "type": "position",
                "geometry": {
                  "x": 533,
                  "y": 559
                }
              },
              "button-product-double-1": {
                "type": "position",
                "geometry": {
                  "x": 443.8,
                  "y": 682.5
                }
              },
              "button-product-double-2": {
                "type": "position",
                "geometry": {
                  "x": 536.3,
                  "y": 682.5
                }
              }
            },
            "double-4-buttons": {
              "button-front-double-1": {
                "type": "position",
                "geometry": {
                  "x": 459,
                  "y": 559
                }
              },
              "button-front-double-2": {
                "type": "position",
                "geometry": {
                  "x": 533,
                  "y": 559
                }
              },
              "button-front-double-3": {
                "type": "position",
                "geometry": {
                  "x": 459,
                  "y": 621
                }
              },
              "button-front-double-4": {
                "type": "position",
                "geometry": {
                  "x": 535,
                  "y": 619
                }
              },
              "button-product-double-1": {
                "type": "position",
                "geometry": {
                  "x": 443.8,
                  "y": 682.5
                }
              },
              "button-product-double-2": {
                "type": "position",
                "geometry": {
                  "x": 536.3,
                  "y": 682.5
                }
              },
              "button-product-double-3": {
                "type": "position",
                "geometry": {
                  "x": 443.8,
                  "y": 760
                }
              },
              "button-product-double-4": {
                "type": "position",
                "geometry": {
                  "x": 538.8,
                  "y": 757.5
                }
              }
            },
            "double-6-buttons": {
              "button-front-double-1": {
                "type": "position",
                "geometry": {
                  "x": 459,
                  "y": 560
                }
              },
              "button-front-double-2": {
                "type": "position",
                "geometry": {
                  "x": 532,
                  "y": 559
                }
              },
              "button-front-double-3": {
                "type": "position",
                "geometry": {
                  "x": 461,
                  "y": 618
                }
              },
              "button-front-double-4": {
                "type": "position",
                "geometry": {
                  "x": 534,
                  "y": 616
                }
              },
              "button-front-double-5": {
                "type": "position",
                "geometry": {
                  "x": 438,
                  "y": 479,
                  "height": 23
                }
              },
              "button-front-double-6": {
                "type": "position",
                "geometry": {
                  "x": 544,
                  "y": 475,
                  "height": 23
                }
              },
              "button-product-double-1": {
                "type": "position",
                "geometry": {
                  "x": 443.8,
                  "y": 683.8
                }
              },
              "button-product-double-2": {
                "type": "position",
                "geometry": {
                  "x": 535,
                  "y": 682.5
                }
              },
              "button-product-double-3": {
                "type": "position",
                "geometry": {
                  "x": 446.3,
                  "y": 756.3
                }
              },
              "button-product-double-4": {
                "type": "position",
                "geometry": {
                  "x": 537.5,
                  "y": 753.8
                }
              },
              "button-product-double-5": {
                "type": "position",
                "geometry": {
                  "x": 417.5,
                  "y": 582.5,
                  "height": 28.8
                }
              },
              "button-product-double-6": {
                "type": "position",
                "geometry": {
                  "x": 550,
                  "y": 577.5,
                  "height": 28.8
                }
              }
            }
          },
          "lockedNodeIds": [
            "coat-front"
          ],
          "paintLayouts": {
            "paint-style-3": {
              "pants-front": {
                "type": "position",
                "geometry": {
                  "x": 324,
                  "y": 622,
                  "width": 359
                }
              }
            }
          }
        },
        {
          "id": "shawl-7",
          "groupId": "lapel-shawl",
          "name": "Shawl Lapel 7",
          "priceDelta": 0,
          "updates": {
            "coat-product": {
              "type": "both",
              "image": "/customizer/double-breasted-notch-slim.png",
              "geometry": {
                "x": 203.8,
                "y": 235,
                "width": 582.5,
                "height": 707.5
              }
            },
            "coat-front": {
              "type": "both",
              "image": "/customizer/double-breasted-notch-slim.png",
              "geometry": {
                "x": 267,
                "y": 201,
                "width": 466,
                "height": 566
              }
            },
            "coat-product-bottom": {
              "type": "position",
              "geometry": {
                "y": 678.3
              }
            },
            "pocket-front-right-1": {
              "type": "position",
              "geometry": {
                "x": 574
              }
            },
            "pocket-product-right-1": {
              "type": "position",
              "geometry": {
                "x": 587.5
              }
            }
          },
          "buttonLayouts": {
            "double-2-buttons": {
              "button-front-double-1": {
                "type": "position",
                "geometry": {
                  "x": 477,
                  "y": 561,
                  "height": 23
                }
              },
              "button-front-double-2": {
                "type": "position",
                "geometry": {
                  "x": 536,
                  "y": 561,
                  "height": 23
                }
              },
              "button-product-double-1": {
                "type": "position",
                "geometry": {
                  "x": 466.3,
                  "y": 685,
                  "height": 28.8
                }
              },
              "button-product-double-2": {
                "type": "position",
                "geometry": {
                  "x": 540,
                  "y": 685,
                  "height": 28.8
                }
              }
            },
            "double-4-buttons": {
              "button-front-double-1": {
                "type": "position",
                "geometry": {
                  "x": 475,
                  "y": 562,
                  "height": 23
                }
              },
              "button-front-double-2": {
                "type": "position",
                "geometry": {
                  "x": 537,
                  "y": 561,
                  "height": 23
                }
              },
              "button-front-double-3": {
                "type": "position",
                "geometry": {
                  "x": 479,
                  "y": 620,
                  "height": 23
                }
              },
              "button-front-double-4": {
                "type": "position",
                "geometry": {
                  "x": 539,
                  "y": 615,
                  "height": 23
                }
              },
              "button-product-double-1": {
                "type": "position",
                "geometry": {
                  "x": 463.8,
                  "y": 686.3,
                  "height": 28.8
                }
              },
              "button-product-double-2": {
                "type": "position",
                "geometry": {
                  "x": 541.3,
                  "y": 685,
                  "height": 28.8
                }
              },
              "button-product-double-3": {
                "type": "position",
                "geometry": {
                  "x": 468.8,
                  "y": 758.8,
                  "height": 28.8
                }
              },
              "button-product-double-4": {
                "type": "position",
                "geometry": {
                  "x": 543.8,
                  "y": 752.5,
                  "height": 28.8
                }
              }
            },
            "double-6-buttons": {
              "button-front-double-1": {
                "type": "position",
                "geometry": {
                  "x": 477,
                  "y": 561,
                  "height": 23
                }
              },
              "button-front-double-2": {
                "type": "position",
                "geometry": {
                  "x": 537,
                  "y": 561,
                  "height": 23
                }
              },
              "button-front-double-3": {
                "type": "position",
                "geometry": {
                  "x": 480,
                  "y": 618,
                  "height": 23
                }
              },
              "button-front-double-4": {
                "type": "position",
                "geometry": {
                  "x": 539,
                  "y": 615,
                  "height": 23
                }
              },
              "button-front-double-5": {
                "type": "position",
                "geometry": {
                  "x": 436,
                  "y": 450,
                  "height": 23
                }
              },
              "button-front-double-6": {
                "type": "position",
                "geometry": {
                  "x": 543,
                  "y": 445,
                  "height": 23
                }
              },
              "button-product-double-1": {
                "type": "position",
                "geometry": {
                  "x": 466.3,
                  "y": 685,
                  "height": 28.8
                }
              },
              "button-product-double-2": {
                "type": "position",
                "geometry": {
                  "x": 541.3,
                  "y": 685,
                  "height": 28.8
                }
              },
              "button-product-double-3": {
                "type": "position",
                "geometry": {
                  "x": 470,
                  "y": 756.3,
                  "height": 28.8
                }
              },
              "button-product-double-4": {
                "type": "position",
                "geometry": {
                  "x": 543.8,
                  "y": 752.5,
                  "height": 28.8
                }
              },
              "button-product-double-5": {
                "type": "position",
                "geometry": {
                  "x": 415,
                  "y": 546.3,
                  "height": 28.8
                }
              },
              "button-product-double-6": {
                "type": "position",
                "geometry": {
                  "x": 548.8,
                  "y": 540,
                  "height": 28.8
                }
              }
            }
          },
          "lockedNodeIds": [
            "coat-front"
          ],
          "paintLayouts": {
            "paint-style-3": {
              "pants-front": {
                "type": "position",
                "geometry": {
                  "x": 322,
                  "y": 604,
                  "width": 362
                }
              }
            }
          }
        },
        {
          "id": "double-breasted-notch-standard",
          "groupId": "lapel-shawl",
          "name": "Notch Standard",
          "priceDelta": 0,
          "updates": {
            "coat-product": {
              "type": "both",
              "image": "/customizer/double-breasted-notch-standard.png",
              "geometry": {
                "x": 203.8,
                "y": 235,
                "width": 582.5,
                "height": 707.5
              }
            },
            "coat-product-bottom": {
              "type": "position",
              "geometry": {
                "y": 678.3
              }
            },
            "pocket-front-left-1": {
              "type": "position",
              "geometry": {
                "x": 578,
                "y": 558
              }
            },
            "pocket-product-left-1": {
              "type": "position",
              "geometry": {
                "x": 592.5,
                "y": 681.3
              }
            },
            "coat-front": {
              "type": "both",
              "image": "/customizer/double-breasted-notch-standard.png",
              "geometry": {
                "x": 267,
                "y": 201,
                "width": 466,
                "height": 566
              }
            }
          },
          "buttonLayouts": {
            "double-2-buttons": {
              "button-front-double-1": {
                "type": "position",
                "geometry": {
                  "x": 462,
                  "y": 564,
                  "height": 23
                }
              },
              "button-front-double-2": {
                "type": "position",
                "geometry": {
                  "x": 532,
                  "y": 561,
                  "height": 23
                }
              },
              "button-product-double-1": {
                "type": "position",
                "geometry": {
                  "x": 447.5,
                  "y": 688.8,
                  "height": 28.8
                }
              },
              "button-product-double-2": {
                "type": "position",
                "geometry": {
                  "x": 535,
                  "y": 685,
                  "height": 28.8
                }
              }
            },
            "double-4-buttons": {
              "button-front-double-1": {
                "type": "position",
                "geometry": {
                  "x": 463,
                  "y": 565,
                  "height": 23
                }
              },
              "button-front-double-2": {
                "type": "position",
                "geometry": {
                  "x": 532,
                  "y": 562,
                  "height": 23
                }
              },
              "button-front-double-3": {
                "type": "position",
                "geometry": {
                  "x": 473,
                  "y": 624,
                  "height": 23
                }
              },
              "button-front-double-4": {
                "type": "position",
                "geometry": {
                  "x": 538,
                  "y": 614,
                  "height": 23
                }
              },
              "button-product-double-1": {
                "type": "position",
                "geometry": {
                  "x": 448.8,
                  "y": 690,
                  "height": 28.8
                }
              },
              "button-product-double-2": {
                "type": "position",
                "geometry": {
                  "x": 535,
                  "y": 686.3,
                  "height": 28.8
                }
              },
              "button-product-double-3": {
                "type": "position",
                "geometry": {
                  "x": 461.3,
                  "y": 763.8,
                  "height": 28.8
                }
              },
              "button-product-double-4": {
                "type": "position",
                "geometry": {
                  "x": 542.5,
                  "y": 751.3,
                  "height": 28.8
                }
              }
            },
            "double-6-buttons": {
              "button-front-double-1": {
                "type": "position",
                "geometry": {
                  "x": 460,
                  "y": 564,
                  "height": 23
                }
              },
              "button-front-double-2": {
                "type": "position",
                "geometry": {
                  "x": 531,
                  "y": 564,
                  "height": 23
                }
              },
              "button-front-double-3": {
                "type": "position",
                "geometry": {
                  "x": 472,
                  "y": 630,
                  "height": 23
                }
              },
              "button-front-double-4": {
                "type": "position",
                "geometry": {
                  "x": 533,
                  "y": 623,
                  "height": 23
                }
              },
              "button-front-double-5": {
                "type": "position",
                "geometry": {
                  "x": 436,
                  "y": 457
                }
              },
              "button-front-double-6": {
                "type": "position",
                "geometry": {
                  "x": 539,
                  "y": 455
                }
              },
              "button-product-double-1": {
                "type": "position",
                "geometry": {
                  "x": 445,
                  "y": 688.8,
                  "height": 28.8
                }
              },
              "button-product-double-2": {
                "type": "position",
                "geometry": {
                  "x": 533.8,
                  "y": 688.8,
                  "height": 28.8
                }
              },
              "button-product-double-3": {
                "type": "position",
                "geometry": {
                  "x": 460,
                  "y": 771.3,
                  "height": 28.8
                }
              },
              "button-product-double-4": {
                "type": "position",
                "geometry": {
                  "x": 536.3,
                  "y": 762.5,
                  "height": 28.8
                }
              },
              "button-product-double-5": {
                "type": "position",
                "geometry": {
                  "x": 415,
                  "y": 555
                }
              },
              "button-product-double-6": {
                "type": "position",
                "geometry": {
                  "x": 543.8,
                  "y": 552.5
                }
              }
            }
          },
          "lockedNodeIds": [],
          "paintLayouts": {
            "paint-style-3": {
              "pants-front": {
                "type": "position",
                "geometry": {
                  "x": 325,
                  "y": 614,
                  "width": 359
                }
              }
            }
          }
        },
        {
          "id": "double-breasted-notch-wide",
          "groupId": "lapel-shawl",
          "name": "Notch Wide",
          "priceDelta": 0,
          "updates": {
            "coat-product": {
              "type": "both",
              "image": "/customizer/double-breasted-notch-wide.png",
              "geometry": {
                "x": 203.8,
                "y": 235,
                "width": 582.5,
                "height": 707.5
              }
            },
            "coat-product-bottom": {
              "type": "position",
              "geometry": {
                "y": 678.3
              }
            },
            "pocket-front-left-1": {
              "type": "position",
              "geometry": {
                "x": 339,
                "y": 619
              }
            },
            "pocket-product-left-1": {
              "type": "position",
              "geometry": {
                "x": 293.8,
                "y": 757.5
              }
            },
            "coat-front": {
              "type": "both",
              "image": "/customizer/double-breasted-notch-wide.png",
              "geometry": {
                "x": 267,
                "y": 201,
                "width": 466,
                "height": 566
              }
            }
          },
          "buttonLayouts": {
            "double-2-buttons": {
              "button-front-double-1": {
                "type": "position",
                "geometry": {
                  "x": 471,
                  "y": 573,
                  "height": 23
                }
              },
              "button-front-double-2": {
                "type": "position",
                "geometry": {
                  "x": 533,
                  "y": 576,
                  "height": 23
                }
              },
              "button-product-double-1": {
                "type": "position",
                "geometry": {
                  "x": 458.8,
                  "y": 700,
                  "height": 28.8
                }
              },
              "button-product-double-2": {
                "type": "position",
                "geometry": {
                  "x": 536.3,
                  "y": 703.8,
                  "height": 28.8
                }
              }
            },
            "double-4-buttons": {
              "button-front-double-1": {
                "type": "position",
                "geometry": {
                  "x": 469,
                  "y": 574,
                  "height": 23
                }
              },
              "button-front-double-2": {
                "type": "position",
                "geometry": {
                  "x": 535,
                  "y": 578,
                  "height": 23
                }
              },
              "button-front-double-3": {
                "type": "position",
                "geometry": {
                  "x": 473,
                  "y": 641,
                  "height": 23
                }
              },
              "button-front-double-4": {
                "type": "position",
                "geometry": {
                  "x": 536,
                  "y": 636,
                  "height": 23
                }
              },
              "button-product-double-1": {
                "type": "position",
                "geometry": {
                  "x": 456.3,
                  "y": 701.3,
                  "height": 28.8
                }
              },
              "button-product-double-2": {
                "type": "position",
                "geometry": {
                  "x": 538.8,
                  "y": 706.3,
                  "height": 28.8
                }
              },
              "button-product-double-3": {
                "type": "position",
                "geometry": {
                  "x": 461.3,
                  "y": 785,
                  "height": 28.8
                }
              },
              "button-product-double-4": {
                "type": "position",
                "geometry": {
                  "x": 540,
                  "y": 778.8,
                  "height": 28.8
                }
              }
            },
            "double-6-buttons": {
              "button-front-double-1": {
                "type": "position",
                "geometry": {
                  "x": 469,
                  "y": 574,
                  "height": 23
                }
              },
              "button-front-double-2": {
                "type": "position",
                "geometry": {
                  "x": 534,
                  "y": 576,
                  "height": 23
                }
              },
              "button-front-double-3": {
                "type": "position",
                "geometry": {
                  "x": 476,
                  "y": 649,
                  "height": 23
                }
              },
              "button-front-double-4": {
                "type": "position",
                "geometry": {
                  "x": 538,
                  "y": 643,
                  "height": 23
                }
              },
              "button-front-double-5": {
                "type": "position",
                "geometry": {
                  "x": 436,
                  "y": 457
                }
              },
              "button-front-double-6": {
                "type": "position",
                "geometry": {
                  "x": 545,
                  "y": 455,
                  "height": 23
                }
              },
              "button-product-double-1": {
                "type": "position",
                "geometry": {
                  "x": 456.3,
                  "y": 701.3,
                  "height": 28.8
                }
              },
              "button-product-double-2": {
                "type": "position",
                "geometry": {
                  "x": 537.5,
                  "y": 703.8,
                  "height": 28.8
                }
              },
              "button-product-double-3": {
                "type": "position",
                "geometry": {
                  "x": 465,
                  "y": 795,
                  "height": 28.8
                }
              },
              "button-product-double-4": {
                "type": "position",
                "geometry": {
                  "x": 542.5,
                  "y": 787.5,
                  "height": 28.8
                }
              },
              "button-product-double-5": {
                "type": "position",
                "geometry": {
                  "x": 415,
                  "y": 555
                }
              },
              "button-product-double-6": {
                "type": "position",
                "geometry": {
                  "x": 551.3,
                  "y": 552.5,
                  "height": 28.8
                }
              }
            }
          },
          "lockedNodeIds": [],
          "paintLayouts": {
            "paint-style-3": {
              "pants-front": {
                "type": "position",
                "geometry": {
                  "x": 325,
                  "y": 612,
                  "width": 358,
                  "height": 705
                }
              }
            }
          }
        }
      ]
    },
    {
      "id": "lapel-notch",
      "name": "Notch Lapels",
      "defaultOptionId": "single-breasted-shawl-wide",
      "dependsOn": "notch",
      "options": [
        {
          "id": "notch-1",
          "groupId": "lapel-notch",
          "name": "Notch Lapel 1",
          "priceDelta": 0,
          "updates": {
            "coat-product": {
              "type": "both",
              "image": "/customizer/notch-1.png",
              "geometry": {
                "x": 205,
                "y": 247.5,
                "width": 583.8,
                "height": 681.3
              }
            },
            "coat-front": {
              "type": "both",
              "image": "/customizer/notch-1.png",
              "geometry": {
                "x": 268,
                "y": 211,
                "width": 467,
                "height": 545
              }
            },
            "pants-front": {
              "type": "position",
              "geometry": {
                "x": 313,
                "y": 650,
                "width": 385,
                "height": 654
              }
            }
          },
          "buttonLayouts": {
            "single-2-buttons": {
              "button-front-single-2": {
                "type": "position",
                "geometry": {
                  "x": 501,
                  "y": 577,
                  "height": 23
                }
              },
              "button-front-single-1": {
                "type": "position",
                "geometry": {
                  "x": 497,
                  "y": 508
                }
              },
              "button-product-single-2": {
                "type": "position",
                "geometry": {
                  "x": 496.3,
                  "y": 705,
                  "height": 28.8
                }
              },
              "button-product-single-1": {
                "type": "position",
                "geometry": {
                  "x": 491.3,
                  "y": 618.8
                }
              }
            },
            "single-1-button": {
              "button-front-single-1": {
                "type": "position",
                "geometry": {
                  "x": 498,
                  "y": 509
                }
              },
              "button-product-single-1": {
                "type": "position",
                "geometry": {
                  "x": 492.5,
                  "y": 620
                }
              }
            }
          },
          "lockedNodeIds": []
        },
        {
          "id": "notch-2",
          "groupId": "lapel-notch",
          "name": "Notch Lapel 2",
          "priceDelta": 0,
          "updates": {
            "coat-product": {
              "type": "both",
              "image": "/customizer/single-breasted-notch-standard.png",
              "geometry": {
                "x": 212.5,
                "y": 242.5,
                "width": 568.8,
                "height": 683.8
              }
            },
            "pocket-front-right-1": {
              "type": "position",
              "geometry": {
                "x": 572,
                "y": 591
              }
            },
            "pocket-product-right-1": {
              "type": "position",
              "geometry": {
                "x": 585,
                "y": 722.5
              }
            },
            "pants-front": {
              "type": "position",
              "geometry": {
                "x": 318,
                "y": 606,
                "width": 371
              }
            },
            "coat-front": {
              "type": "both",
              "image": "/customizer/single-breasted-notch-standard.png",
              "geometry": {
                "x": 274,
                "y": 207,
                "width": 455,
                "height": 547
              }
            }
          },
          "buttonLayouts": {
            "single-2-buttons": {
              "button-front-single-2": {
                "type": "position",
                "geometry": {
                  "x": 498,
                  "y": 590,
                  "height": 23
                }
              },
              "button-front-single-1": {
                "type": "position",
                "geometry": {
                  "x": 494,
                  "y": 528
                }
              },
              "button-product-single-2": {
                "type": "position",
                "geometry": {
                  "x": 492.5,
                  "y": 721.3,
                  "height": 28.8
                }
              },
              "button-product-single-1": {
                "type": "position",
                "geometry": {
                  "x": 487.5,
                  "y": 643.8
                }
              }
            },
            "single-1-button": {
              "button-front-single-1": {
                "type": "position",
                "geometry": {
                  "x": 494,
                  "y": 527
                }
              },
              "button-product-single-1": {
                "type": "position",
                "geometry": {
                  "x": 487.5,
                  "y": 642.5
                }
              }
            }
          },
          "lockedNodeIds": [
            "coat-back",
            "coat-back-2"
          ],
          "paintLayouts": {
            "paint-style-2": {
              "pants-front": {
                "type": "position",
                "geometry": {
                  "x": 326,
                  "y": 608,
                  "width": 374,
                  "height": 708
                },
                "visible": true
              }
            }
          }
        },
        {
          "id": "notch-3",
          "groupId": "lapel-notch",
          "name": "Notch Lapel 3",
          "priceDelta": 0,
          "updates": {
            "coat-product": {
              "type": "both",
              "image": "/customizer/notch-3.png",
              "geometry": {
                "x": 205,
                "y": 242.5,
                "width": 583.8,
                "height": 700
              }
            },
            "coat-front": {
              "type": "both",
              "image": "/customizer/notch-3.png",
              "geometry": {
                "x": 268,
                "y": 207,
                "width": 467,
                "height": 560
              }
            },
            "pants-front": {
              "type": "position",
              "geometry": {
                "y": 614,
                "width": 377
              }
            }
          },
          "buttonLayouts": {
            "single-2-buttons": {
              "button-front-single-2": {
                "type": "position",
                "geometry": {
                  "x": 492,
                  "y": 581,
                  "height": 23
                }
              },
              "button-front-single-1": {
                "type": "position",
                "geometry": {
                  "x": 492,
                  "y": 521
                }
              },
              "button-product-single-2": {
                "type": "position",
                "geometry": {
                  "x": 485,
                  "y": 710,
                  "height": 28.8
                }
              },
              "button-product-single-1": {
                "type": "position",
                "geometry": {
                  "x": 485,
                  "y": 635
                }
              }
            },
            "single-1-button": {
              "button-front-single-1": {
                "type": "position",
                "geometry": {
                  "x": 491,
                  "y": 520
                }
              },
              "button-product-single-1": {
                "type": "position",
                "geometry": {
                  "x": 483.8,
                  "y": 633.8
                }
              }
            }
          },
          "lockedNodeIds": [],
          "paintLayouts": {
            "paint-style-4": {
              "pants-front": {
                "type": "position",
                "geometry": {
                  "x": 344,
                  "y": 616,
                  "width": 332,
                  "height": 711
                },
                "zIndex": 2
              }
            }
          }
        },
        {
          "id": "notch-4",
          "groupId": "lapel-notch",
          "name": "Notch Lapel 4",
          "priceDelta": 0,
          "updates": {
            "coat-product": {
              "type": "both",
              "image": "/customizer/notch-4.png",
              "geometry": {
                "x": 206.3,
                "y": 241.3,
                "width": 585,
                "height": 695
              }
            },
            "coat-front": {
              "type": "both",
              "image": "/customizer/notch-4.png",
              "geometry": {
                "x": 269,
                "y": 206,
                "width": 468,
                "height": 556
              }
            },
            "pants-front": {
              "type": "position",
              "geometry": {
                "y": 611,
                "width": 376,
                "height": 699
              }
            }
          },
          "buttonLayouts": {
            "single-2-buttons": {
              "button-front-single-2": {
                "type": "position",
                "geometry": {
                  "x": 501,
                  "y": 588,
                  "height": 23
                }
              },
              "button-front-single-1": {
                "type": "position",
                "geometry": {
                  "x": 497,
                  "y": 527
                }
              },
              "button-product-single-2": {
                "type": "position",
                "geometry": {
                  "x": 496.3,
                  "y": 718.8,
                  "height": 28.8
                }
              },
              "button-product-single-1": {
                "type": "position",
                "geometry": {
                  "x": 491.3,
                  "y": 642.5
                }
              }
            },
            "single-1-button": {
              "button-front-single-1": {
                "type": "position",
                "geometry": {
                  "x": 497,
                  "y": 525
                }
              },
              "button-product-single-1": {
                "type": "position",
                "geometry": {
                  "x": 491.3,
                  "y": 640
                }
              }
            }
          },
          "lockedNodeIds": [
            "coat-front"
          ]
        },
        {
          "id": "notch-5",
          "groupId": "lapel-notch",
          "name": "Notch Lapel 5",
          "priceDelta": 0,
          "updates": {
            "coat-product": {
              "type": "both",
              "image": "/customizer/notch-5.png",
              "geometry": {
                "x": 202.5,
                "y": 240,
                "width": 590,
                "height": 710
              }
            },
            "coat-front": {
              "type": "both",
              "image": "/customizer/notch-5.png",
              "geometry": {
                "x": 266,
                "y": 205,
                "width": 472,
                "height": 568
              }
            },
            "pants-front": {
              "type": "position",
              "geometry": {
                "y": 609,
                "width": 375,
                "height": 706
              }
            }
          },
          "buttonLayouts": {
            "single-2-buttons": {
              "button-front-single-2": {
                "type": "position",
                "geometry": {
                  "x": 496,
                  "y": 592,
                  "height": 23
                }
              },
              "button-front-single-1": {
                "type": "position",
                "geometry": {
                  "x": 494,
                  "y": 536
                }
              },
              "button-product-single-2": {
                "type": "position",
                "geometry": {
                  "x": 490,
                  "y": 723.8,
                  "height": 28.8
                }
              },
              "button-product-single-1": {
                "type": "position",
                "geometry": {
                  "x": 487.5,
                  "y": 653.8
                }
              }
            },
            "single-1-button": {
              "button-front-single-1": {
                "type": "position",
                "geometry": {
                  "x": 492,
                  "y": 540
                }
              },
              "button-product-single-1": {
                "type": "position",
                "geometry": {
                  "x": 485,
                  "y": 658.8
                }
              }
            }
          },
          "lockedNodeIds": []
        },
        {
          "id": "single-breasted-notch-slim",
          "groupId": "lapel-notch",
          "name": "Notch Slim",
          "priceDelta": 0,
          "updates": {
            "pocket-front-right-1": {
              "type": "position",
              "geometry": {
                "x": 572,
                "y": 591
              }
            },
            "pocket-product-right-1": {
              "type": "position",
              "geometry": {
                "x": 585,
                "y": 722.5
              }
            },
            "pants-front": {
              "type": "position",
              "geometry": {
                "x": 316,
                "y": 608,
                "width": 378,
                "height": 707
              }
            },
            "coat-front": {
              "type": "both",
              "image": "/customizer/single-breasted-notch-slim.png",
              "geometry": {
                "x": 265,
                "y": 211,
                "width": 465,
                "height": 549
              }
            },
            "coat-product": {
              "type": "both",
              "image": "/customizer/single-breasted-notch-slim.png",
              "geometry": {
                "x": 201.3,
                "y": 247.5,
                "width": 581.3,
                "height": 686.3
              }
            }
          },
          "buttonLayouts": {
            "single-2-buttons": {
              "button-front-single-2": {
                "type": "position",
                "geometry": {
                  "x": 496,
                  "y": 599,
                  "height": 23
                }
              },
              "button-front-single-1": {
                "type": "position",
                "geometry": {
                  "x": 494,
                  "y": 538
                }
              },
              "button-product-single-2": {
                "type": "position",
                "geometry": {
                  "x": 490,
                  "y": 732.5,
                  "height": 28.8
                }
              },
              "button-product-single-1": {
                "type": "position",
                "geometry": {
                  "x": 487.5,
                  "y": 656.3
                }
              }
            },
            "single-1-button": {
              "button-front-single-1": {
                "type": "position",
                "geometry": {
                  "x": 492,
                  "y": 539
                }
              },
              "button-product-single-1": {
                "type": "position",
                "geometry": {
                  "x": 485,
                  "y": 657.5
                }
              }
            }
          },
          "lockedNodeIds": [
            "coat-back",
            "coat-back-2"
          ]
        },
        {
          "id": "single-breasted-notch-wide",
          "groupId": "lapel-notch",
          "name": "Notch Wide",
          "priceDelta": 0,
          "updates": {
            "coat-product": {
              "type": "both",
              "image": "/customizer/single-breasted-notch-wide.png",
              "geometry": {
                "x": 212.5,
                "y": 242.5,
                "width": 568.8,
                "height": 683.8
              }
            },
            "pocket-front-right-1": {
              "type": "position",
              "geometry": {
                "x": 572,
                "y": 591
              }
            },
            "pocket-product-right-1": {
              "type": "position",
              "geometry": {
                "x": 585,
                "y": 722.5
              }
            },
            "pants-front": {
              "type": "position",
              "geometry": {
                "x": 316,
                "y": 605,
                "width": 371,
                "height": 700
              }
            },
            "coat-front": {
              "type": "both",
              "image": "/customizer/single-breasted-notch-wide.png",
              "geometry": {
                "x": 274,
                "y": 207,
                "width": 455,
                "height": 547
              }
            },
            "pocket-front-left-2": {
              "type": "position",
              "geometry": {
                "x": 396,
                "y": 538
              }
            },
            "pocket-product-left-2": {
              "type": "position",
              "geometry": {
                "x": 365,
                "y": 656.3
              }
            }
          },
          "buttonLayouts": {
            "single-2-buttons": {
              "button-front-single-2": {
                "type": "position",
                "geometry": {
                  "x": 491,
                  "y": 592,
                  "height": 23
                }
              },
              "button-front-single-1": {
                "type": "position",
                "geometry": {
                  "x": 490,
                  "y": 530
                }
              },
              "button-product-single-2": {
                "type": "position",
                "geometry": {
                  "x": 483.8,
                  "y": 723.8,
                  "height": 28.8
                }
              },
              "button-product-single-1": {
                "type": "position",
                "geometry": {
                  "x": 482.5,
                  "y": 646.3
                }
              }
            },
            "single-1-button": {
              "button-front-single-1": {
                "type": "position",
                "geometry": {
                  "x": 490,
                  "y": 532
                }
              },
              "button-product-single-1": {
                "type": "position",
                "geometry": {
                  "x": 482.5,
                  "y": 648.8
                }
              }
            }
          },
          "lockedNodeIds": [
            "coat-back",
            "coat-back-2"
          ],
          "paintLayouts": {
            "paint-style-4": {
              "pants-front": {
                "type": "position",
                "geometry": {
                  "x": 344,
                  "y": 611,
                  "width": 330
                },
                "zIndex": 2
              }
            }
          }
        },
        {
          "id": "single-breasted-shawl-standard",
          "groupId": "lapel-notch",
          "name": "Shawl Standard",
          "priceDelta": 0,
          "updates": {
            "coat-product": {
              "type": "both",
              "image": "/customizer/single-breasted-shawl-standard.png",
              "geometry": {
                "x": 103.8,
                "y": 206.3,
                "width": 780,
                "height": 791.3
              }
            },
            "pants-front": {
              "type": "position",
              "geometry": {
                "x": 316,
                "width": 370,
                "height": 703
              }
            },
            "coat-front": {
              "type": "both",
              "image": "/customizer/single-breasted-shawl-standard.png",
              "geometry": {
                "x": 187,
                "y": 178,
                "width": 624,
                "height": 633
              }
            }
          },
          "buttonLayouts": {
            "single-2-buttons": {
              "button-front-single-2": {
                "type": "position",
                "geometry": {
                  "x": 495,
                  "y": 605,
                  "height": 23,
                  "width": 18
                }
              },
              "button-front-single-1": {
                "type": "position",
                "geometry": {
                  "x": 492,
                  "y": 529
                }
              },
              "button-product-single-2": {
                "type": "position",
                "geometry": {
                  "x": 488.8,
                  "y": 740,
                  "height": 28.8,
                  "width": 22.5
                }
              },
              "button-product-single-1": {
                "type": "position",
                "geometry": {
                  "x": 485,
                  "y": 645
                }
              }
            },
            "single-1-button": {
              "button-front-single-1": {
                "type": "position",
                "geometry": {
                  "x": 492,
                  "y": 530
                }
              },
              "button-product-single-1": {
                "type": "position",
                "geometry": {
                  "x": 485,
                  "y": 646.3
                }
              }
            }
          },
          "lockedNodeIds": [],
          "paintLayouts": {
            "paint-style-4": {
              "pants-front": {
                "type": "position",
                "geometry": {
                  "x": 345,
                  "y": 612,
                  "width": 330
                },
                "zIndex": 2
              }
            },
            "paint-style-3": {
              "pants-front": {
                "type": "position",
                "geometry": {
                  "x": 324,
                  "y": 606,
                  "width": 360
                }
              }
            },
            "paint-style-2": {
              "pants-front": {
                "type": "position",
                "geometry": {
                  "x": 324,
                  "y": 621,
                  "width": 375,
                  "height": 696
                }
              }
            },
            "paint-style-1": {
              "pants-front": {
                "type": "position",
                "geometry": {
                  "y": 614,
                  "width": 371
                },
                "zIndex": 2
              }
            }
          }
        },
        {
          "id": "single-breasted-shawl-wide",
          "groupId": "lapel-notch",
          "name": "Shawl Wide",
          "priceDelta": 0,
          "updates": {
            "coat-product": {
              "type": "both",
              "image": "/customizer/single-breasted-shawl-wide.png",
              "geometry": {
                "x": 56.3,
                "y": 160,
                "width": 885,
                "height": 867.5
              }
            },
            "pants-front": {
              "type": "position",
              "geometry": {
                "x": 316,
                "width": 370,
                "height": 703
              }
            },
            "coat-front": {
              "type": "both",
              "image": "/customizer/single-breasted-shawl-wide.png",
              "geometry": {
                "x": 149,
                "y": 141,
                "width": 708,
                "height": 694
              }
            }
          },
          "buttonLayouts": {
            "single-2-buttons": {
              "button-front-single-2": {
                "type": "position",
                "geometry": {
                  "x": 496,
                  "y": 595,
                  "height": 23,
                  "width": 18
                }
              },
              "button-front-single-1": {
                "type": "position",
                "geometry": {
                  "x": 492,
                  "y": 522
                }
              },
              "button-product-single-2": {
                "type": "position",
                "geometry": {
                  "x": 490,
                  "y": 727.5,
                  "height": 28.8,
                  "width": 22.5
                }
              },
              "button-product-single-1": {
                "type": "position",
                "geometry": {
                  "x": 485,
                  "y": 636.3
                }
              }
            },
            "single-1-button": {
              "button-front-single-1": {
                "type": "position",
                "geometry": {
                  "x": 493,
                  "y": 522
                }
              },
              "button-product-single-1": {
                "type": "position",
                "geometry": {
                  "x": 486.3,
                  "y": 636.3
                }
              }
            }
          },
          "lockedNodeIds": []
        }
      ]
    },
    {
      "id": "paint-style",
      "name": "Trouser Style",
      "defaultOptionId": "paint-style-2",
      "options": [
        {
          "id": "paint-style-1",
          "groupId": "paint-style",
          "name": "Bell Bottom",
          "priceDelta": 0,
          "updates": {
            "paint-model-front": {
              "type": "both",
              "image": "/customizer/pant-front1.png",
              "geometry": {
                "x": 306,
                "y": 592,
                "width": 385,
                "height": 705
              }
            },
            "paint-model-back": {
              "type": "image",
              "image": "/customizer/pant-back1.png"
            },
            "pants-front": {
              "type": "both",
              "image": "/customizer/pant-front1.png",
              "geometry": {
                "x": 314,
                "y": 602,
                "width": 374,
                "height": 707
              },
              "zIndex": 2
            },
            "pants-back": {
              "type": "both",
              "image": "/customizer/pant-back1.png",
              "visible": true
            },
            "pants-waistcoat": {
              "type": "both",
              "image": "/customizer/pant-front1.png",
              "visible": true
            }
          },
          "lockedNodeIds": [
            "coat-front"
          ],
          "lapelLayouts": {
            "lapel-notch:notch-1": {
              "pants-front": {
                "type": "position",
                "geometry": {
                  "x": 317,
                  "y": 601,
                  "width": 370,
                  "height": 703
                },
                "zIndex": 2
              }
            },
            "lapel-notch:notch-4": {
              "pants-front": {
                "type": "position",
                "geometry": {
                  "x": 314,
                  "width": 375
                },
                "zIndex": 2
              }
            },
            "lapel-notch:single-breasted-notch-slim": {
              "pants-front": {
                "type": "position",
                "geometry": {
                  "x": 315,
                  "width": 375
                },
                "zIndex": 2
              }
            },
            "lapel-notch:notch-2": {
              "pants-front": {
                "type": "position",
                "geometry": {
                  "x": 315,
                  "width": 374
                },
                "zIndex": 2
              }
            },
            "lapel-notch:single-breasted-notch-wide": {
              "pants-front": {
                "type": "position",
                "geometry": {
                  "width": 372
                },
                "zIndex": 2
              }
            },
            "lapel-notch:single-breasted-shawl-wide": {
              "pants-front": {
                "type": "position",
                "geometry": {
                  "x": 316,
                  "y": 602,
                  "width": 376
                },
                "zIndex": 2
              }
            },
            "lapel-shawl:shawl-2": {
              "pants-front": {
                "type": "position",
                "geometry": {
                  "width": 382
                },
                "zIndex": 2
              }
            }
          }
        },
        {
          "id": "paint-style-2",
          "groupId": "paint-style",
          "name": "Straight Fit",
          "priceDelta": 0,
          "updates": {
            "paint-model-front": {
              "type": "both",
              "image": "/customizer/pant-front2.png",
              "geometry": {
                "x": 315,
                "y": 584,
                "height": 706
              }
            },
            "paint-model-back": {
              "type": "both",
              "image": "/customizer/pant-back2.png",
              "geometry": {
                "x": 300,
                "y": 588,
                "width": 399,
                "height": 765
              }
            },
            "pants-back": {
              "type": "both",
              "image": "/customizer/pant-back2.png",
              "geometry": {
                "x": 293,
                "y": 639,
                "width": 405
              }
            },
            "pants-waistcoat": {
              "type": "both",
              "image": "/customizer/pant-front2.png",
              "geometry": {
                "x": 305,
                "y": 612,
                "width": 377
              }
            },
            "coat-back": {
              "type": "position",
              "geometry": {
                "x": 264,
                "y": 198,
                "width": 483,
                "height": 565
              }
            },
            "pants-front": {
              "type": "both",
              "image": "/customizer/pant-front2.png",
              "geometry": {
                "x": 322,
                "y": 635
              }
            }
          },
          "lockedNodeIds": [],
          "lapelLayouts": {
            "lapel-notch:notch-1": {
              "pants-front": {
                "type": "position",
                "geometry": {
                  "x": 320,
                  "y": 621,
                  "width": 386,
                  "height": 691
                }
              }
            },
            "lapel-notch:notch-4": {
              "pants-front": {
                "type": "position",
                "geometry": {
                  "x": 322,
                  "width": 379
                }
              }
            },
            "lapel-notch:notch-5": {
              "pants-front": {
                "type": "position",
                "geometry": {
                  "x": 324,
                  "y": 623,
                  "width": 378,
                  "height": 694
                }
              }
            },
            "lapel-notch:single-breasted-notch-slim": {
              "pants-front": {
                "type": "position",
                "geometry": {
                  "x": 321,
                  "width": 381
                }
              }
            },
            "lapel-notch:single-breasted-notch-wide": {
              "pants-front": {
                "type": "position",
                "geometry": {
                  "x": 323,
                  "y": 617,
                  "width": 382,
                  "height": 696
                }
              }
            },
            "lapel-notch:single-breasted-shawl-wide": {
              "pants-front": {
                "type": "position",
                "geometry": {
                  "x": 322,
                  "y": 613,
                  "width": 383,
                  "height": 702
                },
                "visible": true
              }
            },
            "lapel-notch:notch-3": {
              "pants-front": {
                "type": "position",
                "geometry": {
                  "x": 322,
                  "width": 380,
                  "height": 706
                }
              }
            },
            "lapel-shawl:double-breasted-notch-standard": {
              "pants-front": {
                "type": "position",
                "geometry": {
                  "x": 322,
                  "y": 608,
                  "width": 380,
                  "height": 706
                },
                "visible": true,
                "zIndex": 2
              }
            },
            "lapel-shawl:shawl-2": {
              "pants-front": {
                "type": "position",
                "geometry": {
                  "x": 322,
                  "y": 608,
                  "width": 380,
                  "height": 706
                },
                "visible": true
              }
            },
            "lapel-shawl:shawl-3": {
              "pants-front": {
                "type": "position",
                "geometry": {
                  "x": 322,
                  "y": 608,
                  "width": 380,
                  "height": 706
                },
                "visible": true
              }
            },
            "lapel-shawl:shawl-4": {
              "pants-front": {
                "type": "position",
                "geometry": {
                  "x": 322,
                  "y": 608,
                  "width": 380,
                  "height": 706
                },
                "visible": true
              }
            },
            "lapel-shawl:shawl-5": {
              "pants-front": {
                "type": "position",
                "geometry": {
                  "x": 322,
                  "y": 608,
                  "width": 380,
                  "height": 706
                },
                "visible": true
              }
            },
            "lapel-shawl:shawl-6": {
              "pants-front": {
                "type": "position",
                "geometry": {
                  "x": 322,
                  "y": 608,
                  "width": 380,
                  "height": 706
                },
                "visible": true
              }
            },
            "lapel-shawl:shawl-7": {
              "pants-front": {
                "type": "position",
                "geometry": {
                  "x": 322,
                  "y": 608,
                  "width": 380,
                  "height": 706
                },
                "visible": true
              }
            },
            "lapel-shawl:double-breasted-notch-wide": {
              "pants-front": {
                "type": "position",
                "geometry": {
                  "x": 322,
                  "y": 608,
                  "width": 380,
                  "height": 706
                },
                "visible": true
              }
            }
          }
        },
        {
          "id": "paint-style-3",
          "groupId": "paint-style",
          "name": "Regular Fit",
          "priceDelta": 0,
          "updates": {
            "paint-model-front": {
              "type": "both",
              "image": "/customizer/pant-front3.png",
              "geometry": {
                "x": 320,
                "y": 588,
                "width": 360
              }
            },
            "paint-model-back": {
              "type": "both",
              "image": "/customizer/pant-back3.png",
              "geometry": {
                "x": 306,
                "y": 589,
                "width": 398,
                "height": 769
              }
            },
            "pants-back": {
              "type": "both",
              "image": "/customizer/pant-back3.png",
              "geometry": {
                "x": 312,
                "y": 631,
                "width": 379
              }
            },
            "pants-waistcoat": {
              "type": "both",
              "image": "/customizer/pant-front3.png",
              "geometry": {
                "x": 311,
                "y": 612,
                "width": 355
              }
            },
            "coat-back": {
              "type": "position",
              "geometry": {
                "x": 265,
                "y": 197,
                "width": 482,
                "height": 576
              }
            },
            "pants-front": {
              "type": "both",
              "image": "/customizer/pant-front3.png",
              "geometry": {
                "x": 323,
                "y": 644,
                "width": 364
              }
            }
          },
          "lapelLayouts": {
            "lapel-notch:notch-1": {
              "pants-front": {
                "type": "position",
                "geometry": {
                  "x": 323,
                  "y": 631,
                  "width": 366,
                  "height": 682
                }
              }
            },
            "lapel-notch:notch-3": {
              "pants-front": {
                "type": "position",
                "geometry": {
                  "x": 320,
                  "y": 618,
                  "width": 368
                }
              }
            },
            "lapel-notch:notch-4": {
              "pants-front": {
                "type": "position",
                "geometry": {
                  "x": 319,
                  "width": 368
                }
              }
            },
            "lapel-notch:notch-5": {
              "pants-front": {
                "type": "position",
                "geometry": {
                  "x": 325,
                  "y": 615,
                  "width": 361
                }
              }
            },
            "lapel-notch:single-breasted-notch-slim": {
              "pants-front": {
                "type": "position",
                "geometry": {
                  "x": 326,
                  "width": 360
                }
              }
            },
            "lapel-notch:single-breasted-notch-wide": {
              "pants-front": {
                "type": "position",
                "geometry": {
                  "x": 318
                }
              }
            },
            "lapel-notch:single-breasted-shawl-standard": {
              "paint-model-front": {
                "type": "position",
                "geometry": {
                  "x": 321,
                  "y": 588,
                  "width": 360
                }
              }
            },
            "lapel-notch:single-breasted-shawl-wide": {
              "pants-front": {
                "type": "position",
                "geometry": {
                  "x": 325,
                  "y": 623,
                  "width": 359,
                  "height": 690
                }
              },
              "paint-model-front": {
                "type": "position",
                "geometry": {
                  "x": 323,
                  "y": 586,
                  "width": 358,
                  "height": 701
                }
              }
            },
            "lapel-shawl:double-breasted-notch-wide": {
              "paint-model-front": {
                "type": "position",
                "geometry": {
                  "x": 320,
                  "y": 588,
                  "width": 362,
                  "height": 704
                }
              }
            },
            "lapel-shawl:shawl-1": {
              "pants-front": {
                "type": "position",
                "geometry": {
                  "x": 325,
                  "y": 641,
                  "width": 361,
                  "height": 685
                }
              }
            }
          }
        },
        {
          "id": "paint-style-4",
          "groupId": "paint-style",
          "name": "Loose Fit",
          "priceDelta": 0,
          "updates": {
            "paint-model-front": {
              "type": "both",
              "image": "/customizer/pant-front4.png",
              "geometry": {
                "x": 345,
                "width": 321,
                "height": 698
              }
            },
            "paint-model-back": {
              "type": "both",
              "image": "/customizer/pant-back4.png",
              "geometry": {
                "x": 312,
                "y": 589,
                "width": 376,
                "height": 761
              }
            },
            "pants-back": {
              "type": "both",
              "image": "/customizer/pant-back4.png",
              "geometry": {
                "x": 312,
                "y": 621,
                "width": 376,
                "height": 710
              }
            },
            "pants-waistcoat": {
              "type": "both",
              "image": "/customizer/pant-front4.png",
              "geometry": {
                "x": 332,
                "y": 643,
                "width": 327,
                "height": 663
              }
            },
            "coat-back": {
              "type": "position",
              "geometry": {
                "x": 264,
                "width": 483
              }
            },
            "pants-front": {
              "type": "both",
              "image": "/customizer/pant-front4.png",
              "geometry": {
                "x": 346,
                "y": 601,
                "width": 328,
                "height": 711
              },
              "zIndex": 2
            }
          },
          "lapelLayouts": {
            "lapel-notch:notch-1": {
              "pants-front": {
                "type": "position",
                "geometry": {
                  "x": 342,
                  "y": 640,
                  "width": 339,
                  "height": 669
                },
                "zIndex": 2
              }
            },
            "lapel-notch:notch-2": {
              "pants-front": {
                "type": "position",
                "geometry": {
                  "x": 344,
                  "width": 330,
                  "height": 711
                },
                "zIndex": 2
              }
            },
            "lapel-notch:notch-3": {
              "paint-model-front": {
                "type": "position",
                "geometry": {
                  "x": 343,
                  "width": 325,
                  "height": 698
                }
              }
            },
            "lapel-notch:notch-4": {
              "pants-front": {
                "type": "position",
                "geometry": {
                  "x": 342,
                  "y": 623,
                  "width": 335
                },
                "zIndex": 2
              }
            },
            "lapel-notch:notch-5": {
              "pants-front": {
                "type": "position",
                "geometry": {
                  "x": 341,
                  "y": 655,
                  "width": 339,
                  "height": 666
                },
                "zIndex": 2
              }
            },
            "lapel-notch:single-breasted-notch-slim": {
              "pants-front": {
                "type": "position",
                "geometry": {
                  "x": 343,
                  "y": 609,
                  "width": 331
                },
                "zIndex": 2
              }
            },
            "lapel-notch:single-breasted-shawl-standard": {
              "paint-model-front": {
                "type": "position",
                "geometry": {
                  "x": 342,
                  "width": 329,
                  "height": 707
                }
              }
            },
            "lapel-notch:single-breasted-shawl-wide": {
              "pants-front": {
                "type": "position",
                "geometry": {
                  "x": 342,
                  "y": 624,
                  "width": 336,
                  "height": 691
                },
                "zIndex": 2
              }
            },
            "lapel-shawl:shawl-1": {
              "paint-model-front": {
                "type": "position",
                "geometry": {
                  "x": 342,
                  "width": 328,
                  "height": 711
                }
              },
              "pants-front": {
                "type": "position",
                "geometry": {
                  "x": 342,
                  "width": 335,
                  "height": 697
                },
                "zIndex": 2,
                "visible": true
              }
            },
            "lapel-shawl:double-breasted-notch-standard": {
              "pants-front": {
                "type": "position",
                "geometry": {
                  "x": 344,
                  "width": 332
                },
                "zIndex": 2
              }
            },
            "lapel-shawl:double-breasted-notch-wide": {
              "paint-model-front": {
                "type": "position",
                "geometry": {
                  "x": 341,
                  "y": 588,
                  "width": 327,
                  "height": 710
                }
              },
              "pants-front": {
                "type": "position",
                "geometry": {
                  "x": 346,
                  "y": 599,
                  "width": 327,
                  "height": 709
                },
                "zIndex": 2
              }
            },
            "lapel-shawl:shawl-4": {
              "pants-front": {
                "type": "position",
                "geometry": {
                  "x": 346,
                  "width": 328
                },
                "zIndex": 2
              }
            }
          },
          "lockedNodeIds": []
        }
      ]
    },
    {
      "id": "waistcoat-style",
      "name": "Waistcoat Style",
      "defaultOptionId": "no-waistcoat",
      "options": [
        {
          "id": "no-waistcoat",
          "groupId": "waistcoat-style",
          "name": "No Waistcoat",
          "priceDelta": 0,
          "updates": {
            "waistcoat-single": {
              "type": "position",
              "visible": false
            },
            "waistcoat-double": {
              "type": "position",
              "visible": false
            }
          }
        },
        {
          "id": "single-breasted",
          "groupId": "waistcoat-style",
          "name": "Single Breasted",
          "priceDelta": 0,
          "updates": {
            "waistcoat-double": {
              "type": "position",
              "visible": false
            },
            "waistcoat-shirt-base": {
              "type": "position",
              "geometry": {
                "x": 20,
                "y": 68,
                "width": 941,
                "height": 1323
              }
            },
            "waistcoat-single": {
              "type": "position",
              "geometry": {
                "x": 333,
                "y": 233,
                "width": 301,
                "height": 535
              },
              "visible": true
            }
          }
        },
        {
          "id": "double-breasted",
          "groupId": "waistcoat-style",
          "name": "Double Breasted",
          "priceDelta": 0,
          "updates": {
            "waistcoat-single": {
              "type": "position",
              "visible": false
            },
            "waistcoat-shirt-base": {
              "type": "position",
              "geometry": {
                "x": 18,
                "y": 69,
                "width": 946,
                "height": 1335
              }
            },
            "waistcoat-double": {
              "type": "position",
              "geometry": {
                "x": 335,
                "y": 241,
                "width": 306
              },
              "visible": true
            }
          }
        }
      ]
    },
    {
      "id": "single-button-count",
      "name": "Single Breasted Buttons",
      "defaultOptionId": "single-1-button",
      "dependsOn": "notch",
      "options": [
        {
          "id": "single-1-button",
          "groupId": "single-button-count",
          "name": "Single Breasted - 1 Button",
          "priceDelta": 0,
          "updates": {
            "pocket-front-right-1": {
              "type": "position",
              "geometry": {
                "x": 394,
                "y": 560
              }
            },
            "pocket-product-right-1": {
              "type": "position",
              "geometry": {
                "x": 362.5,
                "y": 683.8
              }
            },
            "pants-front": {
              "type": "position",
              "visible": true
            },
            "pocket-front-left-2": {
              "type": "position",
              "geometry": {
                "x": 384
              }
            },
            "pocket-product-left-2": {
              "type": "position",
              "geometry": {
                "x": 350
              }
            }
          },
          "lockedNodeIds": [
            "coat-front"
          ]
        },
        {
          "id": "single-2-buttons",
          "groupId": "single-button-count",
          "name": "Single Breasted - 2 Buttons",
          "priceDelta": 0,
          "updates": {
            "pocket-front-right-1": {
              "type": "position",
              "geometry": {
                "x": 571
              }
            },
            "pocket-front-left-2": {
              "type": "position",
              "geometry": {
                "x": 384
              }
            },
            "pocket-product-left-2": {
              "type": "position",
              "geometry": {
                "x": 350
              }
            },
            "pocket-product-right-1": {
              "type": "position",
              "geometry": {
                "x": 583.8
              }
            }
          },
          "lockedNodeIds": [
            "coat-front"
          ]
        }
      ]
    },
    {
      "id": "double-button-count",
      "name": "Double Breasted Buttons",
      "defaultOptionId": "double-2-buttons",
      "dependsOn": "shawl",
      "options": [
        {
          "id": "double-2-buttons",
          "groupId": "double-button-count",
          "name": "Double Breasted - 2 Buttons",
          "priceDelta": 0,
          "updates": {
            "pocket-front-left-1": {
              "type": "position",
              "geometry": {
                "x": 369,
                "y": 605
              }
            },
            "pocket-product-left-1": {
              "type": "position",
              "geometry": {
                "x": 331.3,
                "y": 740
              }
            }
          },
          "lockedNodeIds": [
            "coat-front"
          ]
        },
        {
          "id": "double-4-buttons",
          "groupId": "double-button-count",
          "name": "Double Breasted - 4 Buttons",
          "priceDelta": 0,
          "updates": {
            "pocket-front-left-1": {
              "type": "position",
              "geometry": {
                "x": 376
              }
            },
            "pocket-product-left-1": {
              "type": "position",
              "geometry": {
                "x": 340
              }
            },
            "pants-front": {
              "type": "position",
              "visible": true
            }
          },
          "lockedNodeIds": [
            "coat-front"
          ]
        },
        {
          "id": "double-6-buttons",
          "groupId": "double-button-count",
          "name": "Double Breasted - 6 Buttons",
          "priceDelta": 0,
          "updates": {
            "pocket-front-left-1": {
              "type": "position",
              "geometry": {
                "x": 369,
                "y": 597
              }
            },
            "pocket-front-left-2": {
              "type": "position",
              "geometry": {
                "x": 382
              }
            },
            "pocket-product-left-1": {
              "type": "position",
              "geometry": {
                "x": 331.3,
                "y": 730
              }
            },
            "pocket-product-left-2": {
              "type": "position",
              "geometry": {
                "x": 347.5
              }
            },
            "pants-front": {
              "type": "position",
              "geometry": {
                "y": 613
              },
              "visible": true
            },
            "pocket-front-right-1": {
              "type": "position",
              "geometry": {
                "x": 570,
                "y": 604
              }
            },
            "pocket-product-right-1": {
              "type": "position",
              "geometry": {
                "x": 582.5,
                "y": 738.8
              }
            }
          },
          "lockedNodeIds": [
            "coat-front",
            "shirt-base",
            "model-base"
          ]
        }
      ]
    },
    {
      "id": "back-coat-style",
      "name": "Back Style",
      "defaultOptionId": "back-coat-1",
      "options": [
        {
          "id": "back-coat-1",
          "groupId": "back-coat-style",
          "name": "Center Vent",
          "priceDelta": 0,
          "updates": {
            "coat-back": {
              "type": "position",
              "geometry": {
                "y": 201,
                "height": 562
              }
            },
            "coat-back-2": {
              "type": "position",
              "visible": false
            }
          }
        },
        {
          "id": "back-coat-2",
          "groupId": "back-coat-style",
          "name": "Side Vents",
          "priceDelta": 0,
          "updates": {
            "coat-back": {
              "type": "position",
              "visible": false
            },
            "coat-back-2": {
              "type": "position",
              "visible": true
            }
          }
        }
      ]
    },
    {
      "id": "coat-pocket-style",
      "name": "Pockets",
      "defaultOptionId": "pocket-with-flap",
      "options": [
        {
          "id": "pocket-with-flap",
          "groupId": "coat-pocket-style",
          "name": "With flap",
          "priceDelta": 0,
          "updates": {
            "pocket-front-left-1": {
              "type": "both",
              "image": "/customizer/with-flap-left.png",
              "visible": true,
              "geometry": {
                "x": 606,
                "y": 547,
                "width": 88,
                "height": 46
              }
            },
            "pocket-front-left-2": {
              "type": "both",
              "image": "/customizer/with-flap-left.png",
              "visible": false,
              "geometry": {
                "x": 606,
                "y": 493,
                "width": 88,
                "height": 46
              }
            },
            "pocket-front-right-1": {
              "type": "both",
              "image": "/customizer/with-flap-right.png",
              "visible": true,
              "geometry": {
                "x": 326,
                "y": 547,
                "width": 88,
                "height": 46
              }
            },
            "pocket-product-left-1": {
              "type": "both",
              "image": "/customizer/with-flap-left.png",
              "visible": true,
              "geometry": {
                "x": 627.5,
                "y": 667.5,
                "width": 110,
                "height": 57.5
              }
            },
            "pocket-product-left-2": {
              "type": "both",
              "image": "/customizer/with-flap-left.png",
              "visible": false,
              "geometry": {
                "x": 627.5,
                "y": 600,
                "width": 110,
                "height": 57.5
              }
            },
            "pocket-product-right-1": {
              "type": "both",
              "image": "/customizer/with-flap-right.png",
              "visible": true,
              "geometry": {
                "x": 277.5,
                "y": 667.5,
                "width": 110,
                "height": 57.5
              }
            },
            "coat-product": {
              "type": "position",
              "geometry": {
                "x": 201,
                "y": 250
              }
            },
            "pants-front": {
              "type": "position",
              "geometry": {
                "x": 312,
                "y": 634,
                "width": 379,
                "height": 683
              }
            }
          },
          "pocketLayouts": {
            "lapel-shawl:shawl-1": {
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 370,
                  "y": 604,
                  "width": 56,
                  "height": 53
                }
              },
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 578,
                  "y": 597,
                  "width": 57,
                  "height": 48
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 332.5,
                  "y": 738.8,
                  "width": 70,
                  "height": 66.3
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 592.5,
                  "y": 730,
                  "width": 71.3,
                  "height": 60
                }
              }
            },
            "lapel-shawl:shawl-2": {
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 369,
                  "y": 604,
                  "width": 56,
                  "height": 53
                }
              },
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 577,
                  "y": 597,
                  "width": 57,
                  "height": 48
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 331.3,
                  "y": 738.8,
                  "width": 70,
                  "height": 66.3
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 591.3,
                  "y": 730,
                  "width": 71.3,
                  "height": 60
                }
              }
            },
            "lapel-shawl:shawl-3": {
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 370,
                  "y": 604,
                  "width": 55,
                  "height": 52
                }
              },
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 576,
                  "y": 597,
                  "width": 57,
                  "height": 49
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 332.5,
                  "y": 738.8,
                  "width": 68.8,
                  "height": 65
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 590,
                  "y": 730,
                  "width": 71.3,
                  "height": 61.3
                }
              }
            },
            "lapel-shawl:shawl-4": {
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 370,
                  "y": 604,
                  "width": 56,
                  "height": 53
                }
              },
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 578,
                  "y": 597,
                  "width": 57,
                  "height": 50
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 332.5,
                  "y": 738.8,
                  "width": 70,
                  "height": 66.3
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 592.5,
                  "y": 730,
                  "width": 71.3,
                  "height": 62.5
                }
              }
            },
            "lapel-shawl:shawl-5": {
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 367,
                  "y": 604,
                  "width": 56,
                  "height": 53
                }
              },
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 577,
                  "y": 597,
                  "width": 57,
                  "height": 48
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 328.8,
                  "y": 738.8,
                  "width": 70,
                  "height": 66.3
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 591.3,
                  "y": 730,
                  "width": 71.3,
                  "height": 60
                }
              }
            },
            "lapel-shawl:shawl-6": {
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 372,
                  "y": 603,
                  "width": 56,
                  "height": 53
                }
              },
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 578,
                  "y": 597,
                  "width": 57,
                  "height": 48
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 335,
                  "y": 737.5,
                  "width": 70,
                  "height": 66.3
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 592.5,
                  "y": 730,
                  "width": 71.3,
                  "height": 60
                }
              }
            },
            "lapel-shawl:shawl-7": {
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 370,
                  "y": 604,
                  "width": 56,
                  "height": 53
                }
              },
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 573,
                  "y": 598,
                  "width": 57,
                  "height": 48
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 332.5,
                  "y": 738.8,
                  "width": 70,
                  "height": 66.3
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 586.3,
                  "y": 731.3,
                  "width": 71.3,
                  "height": 60
                }
              }
            },
            "lapel-notch:notch-1": {
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 374,
                  "y": 596,
                  "width": 55,
                  "height": 48
                },
                "visible": true
              },
              "pocket-front-left-2": {
                "type": "position",
                "geometry": {
                  "x": 606,
                  "y": 493,
                  "width": 88,
                  "height": 46
                },
                "visible": false
              },
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 575,
                  "y": 592,
                  "width": 56,
                  "height": 47
                },
                "visible": true
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 337.5,
                  "y": 728.8,
                  "width": 68.8,
                  "height": 60
                },
                "visible": true
              },
              "pocket-product-left-2": {
                "type": "position",
                "geometry": {
                  "x": 627.5,
                  "y": 600,
                  "width": 110,
                  "height": 57.5
                },
                "visible": false
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 588.8,
                  "y": 723.8,
                  "width": 70,
                  "height": 58.8
                },
                "visible": true
              }
            },
            "lapel-notch:notch-2": {
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 370,
                  "y": 604,
                  "width": 59,
                  "height": 47
                },
                "visible": true
              },
              "pocket-front-left-2": {
                "type": "position",
                "geometry": {
                  "x": 606,
                  "y": 493,
                  "width": 88,
                  "height": 46
                },
                "visible": false
              },
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 570,
                  "y": 597,
                  "width": 56,
                  "height": 47
                },
                "visible": true
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 332.5,
                  "y": 738.8,
                  "width": 73.8,
                  "height": 58.8
                },
                "visible": true
              },
              "pocket-product-left-2": {
                "type": "position",
                "geometry": {
                  "x": 627.5,
                  "y": 600,
                  "width": 110,
                  "height": 57.5
                },
                "visible": false
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 582.5,
                  "y": 730,
                  "width": 70,
                  "height": 58.8
                },
                "visible": true
              }
            },
            "lapel-notch:notch-3": {
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 371,
                  "y": 582,
                  "width": 59,
                  "height": 47
                },
                "visible": true
              },
              "pocket-front-left-2": {
                "type": "position",
                "geometry": {
                  "x": 606,
                  "y": 493,
                  "width": 88,
                  "height": 46
                },
                "visible": false
              },
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 571,
                  "y": 583,
                  "width": 56,
                  "height": 47
                },
                "visible": true
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 333.8,
                  "y": 711.3,
                  "width": 73.8,
                  "height": 58.8
                },
                "visible": true
              },
              "pocket-product-left-2": {
                "type": "position",
                "geometry": {
                  "x": 627.5,
                  "y": 600,
                  "width": 110,
                  "height": 57.5
                },
                "visible": false
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 583.8,
                  "y": 712.5,
                  "width": 70,
                  "height": 58.8
                },
                "visible": true
              }
            },
            "lapel-notch:notch-4": {
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 373,
                  "y": 595,
                  "width": 59,
                  "height": 47
                },
                "visible": true
              },
              "pocket-front-left-2": {
                "type": "position",
                "geometry": {
                  "x": 606,
                  "y": 493,
                  "width": 88,
                  "height": 46
                },
                "visible": false
              },
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 576,
                  "y": 589,
                  "width": 56,
                  "height": 47
                },
                "visible": true
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 336.3,
                  "y": 727.5,
                  "width": 73.8,
                  "height": 58.8
                },
                "visible": true
              },
              "pocket-product-left-2": {
                "type": "position",
                "geometry": {
                  "x": 627.5,
                  "y": 600,
                  "width": 110,
                  "height": 57.5
                },
                "visible": false
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 590,
                  "y": 720,
                  "width": 70,
                  "height": 58.8
                },
                "visible": true
              }
            },
            "lapel-notch:notch-5": {
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 372,
                  "y": 603,
                  "width": 59,
                  "height": 47
                },
                "visible": true
              },
              "pocket-front-left-2": {
                "type": "position",
                "geometry": {
                  "x": 606,
                  "y": 493,
                  "width": 88,
                  "height": 46
                },
                "visible": false
              },
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 573,
                  "y": 590,
                  "width": 56,
                  "height": 47
                },
                "visible": true
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 335,
                  "y": 737.5,
                  "width": 73.8,
                  "height": 58.8
                },
                "visible": true
              },
              "pocket-product-left-2": {
                "type": "position",
                "geometry": {
                  "x": 627.5,
                  "y": 600,
                  "width": 110,
                  "height": 57.5
                },
                "visible": false
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 586.3,
                  "y": 721.3,
                  "width": 70,
                  "height": 58.8
                },
                "visible": true
              }
            },
            "coat-style:mandarin": {
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 378,
                  "y": 596,
                  "width": 61,
                  "height": 42
                }
              },
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 570,
                  "y": 592,
                  "width": 58,
                  "height": 42
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 342.5,
                  "y": 728.8,
                  "width": 76.3,
                  "height": 52.5
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 582.5,
                  "y": 723.8,
                  "width": 72.5,
                  "height": 52.5
                }
              }
            },
            "lapel-notch:single-breasted-notch-slim": {
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 380,
                  "y": 596,
                  "width": 55,
                  "height": 48
                },
                "visible": true
              },
              "pocket-front-left-2": {
                "type": "position",
                "geometry": {
                  "x": 606,
                  "y": 493,
                  "width": 88,
                  "height": 46
                },
                "visible": false
              },
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 569,
                  "y": 593,
                  "width": 56,
                  "height": 47
                },
                "visible": true
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 345,
                  "y": 728.8,
                  "width": 68.8,
                  "height": 60
                },
                "visible": true
              },
              "pocket-product-left-2": {
                "type": "position",
                "geometry": {
                  "x": 627.5,
                  "y": 600,
                  "width": 110,
                  "height": 57.5
                },
                "visible": false
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 581.3,
                  "y": 725,
                  "width": 70,
                  "height": 58.8
                },
                "visible": true
              }
            },
            "lapel-notch:single-breasted-notch-wide": {
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 389,
                  "y": 595,
                  "width": 55,
                  "height": 48
                },
                "visible": true
              },
              "pocket-front-left-2": {
                "type": "position",
                "geometry": {
                  "x": 606,
                  "y": 493,
                  "width": 88,
                  "height": 46
                },
                "visible": false
              },
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 567,
                  "y": 593,
                  "width": 56,
                  "height": 47
                },
                "visible": true
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 356.3,
                  "y": 727.5,
                  "width": 68.8,
                  "height": 60
                },
                "visible": true
              },
              "pocket-product-left-2": {
                "type": "position",
                "geometry": {
                  "x": 627.5,
                  "y": 600,
                  "width": 110,
                  "height": 57.5
                },
                "visible": false
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 578.8,
                  "y": 725,
                  "width": 70,
                  "height": 58.8
                },
                "visible": true
              }
            },
            "lapel-notch:single-breasted-shawl-standard": {
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 374,
                  "y": 596,
                  "width": 55,
                  "height": 48
                },
                "visible": true
              },
              "pocket-front-left-2": {
                "type": "position",
                "geometry": {
                  "x": 606,
                  "y": 493,
                  "width": 88,
                  "height": 46
                },
                "visible": false
              },
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 569,
                  "y": 597,
                  "width": 55,
                  "height": 47
                },
                "visible": true
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 337.5,
                  "y": 728.8,
                  "width": 68.8,
                  "height": 60
                },
                "visible": true
              },
              "pocket-product-left-2": {
                "type": "position",
                "geometry": {
                  "x": 627.5,
                  "y": 600,
                  "width": 110,
                  "height": 57.5
                },
                "visible": false
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 581.3,
                  "y": 730,
                  "width": 68.8,
                  "height": 58.8
                },
                "visible": true
              }
            },
            "lapel-notch:single-breasted-shawl-wide": {
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 377,
                  "y": 596,
                  "width": 55,
                  "height": 48
                },
                "visible": true
              },
              "pocket-front-left-2": {
                "type": "position",
                "geometry": {
                  "x": 606,
                  "y": 493,
                  "width": 88,
                  "height": 46
                },
                "visible": false
              },
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 571,
                  "y": 593,
                  "width": 56,
                  "height": 47
                },
                "visible": true
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 341.3,
                  "y": 728.8,
                  "width": 68.8,
                  "height": 60
                },
                "visible": true
              },
              "pocket-product-left-2": {
                "type": "position",
                "geometry": {
                  "x": 627.5,
                  "y": 600,
                  "width": 110,
                  "height": 57.5
                },
                "visible": false
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 583.8,
                  "y": 725,
                  "width": 70,
                  "height": 58.8
                },
                "visible": true
              }
            },
            "lapel-shawl:double-breasted-notch-standard": {
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 374,
                  "y": 591,
                  "width": 54
                }
              },
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 568,
                  "y": 584,
                  "width": 57
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 337.5,
                  "y": 722.5,
                  "width": 67.5
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 580,
                  "y": 713.8,
                  "width": 71.3
                }
              }
            },
            "lapel-shawl:double-breasted-notch-wide": {
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 378,
                  "y": 601,
                  "width": 52,
                  "height": 52
                }
              },
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 576,
                  "y": 585,
                  "width": 49,
                  "height": 53
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 342.5,
                  "y": 735,
                  "width": 65,
                  "height": 65
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 590,
                  "y": 715,
                  "width": 61.3,
                  "height": 66.3
                }
              }
            }
          },
          "lockedNodeIds": [
            "coat-front",
            "shirt-base"
          ]
        },
        {
          "id": "pocket-double-welted",
          "groupId": "coat-pocket-style",
          "name": "Double-welted",
          "priceDelta": 0,
          "updates": {
            "pocket-front-left-1": {
              "type": "both",
              "image": "/customizer/double-welted-left.png",
              "visible": true,
              "geometry": {
                "x": 606,
                "y": 555,
                "width": 88,
                "height": 30
              }
            },
            "pocket-front-left-2": {
              "type": "both",
              "image": "/customizer/double-welted-left.png",
              "visible": false,
              "geometry": {
                "x": 606,
                "y": 501,
                "width": 88,
                "height": 30
              }
            },
            "pocket-front-right-1": {
              "type": "both",
              "image": "/customizer/double-welted-right.png",
              "visible": true,
              "geometry": {
                "x": 326,
                "y": 555,
                "width": 88,
                "height": 30
              }
            },
            "pocket-product-left-1": {
              "type": "both",
              "image": "/customizer/double-welted-left.png",
              "visible": true,
              "geometry": {
                "x": 627.5,
                "y": 677.5,
                "width": 110,
                "height": 37.5
              }
            },
            "pocket-product-left-2": {
              "type": "both",
              "image": "/customizer/double-welted-left.png",
              "visible": false,
              "geometry": {
                "x": 627.5,
                "y": 610,
                "width": 110,
                "height": 37.5
              }
            },
            "pocket-product-right-1": {
              "type": "both",
              "image": "/customizer/double-welted-right.png",
              "visible": true,
              "geometry": {
                "x": 277.5,
                "y": 677.5,
                "width": 110,
                "height": 37.5
              }
            },
            "pants-front": {
              "type": "position",
              "geometry": {
                "x": 311,
                "y": 633,
                "width": 379,
                "height": 694
              }
            }
          },
          "pocketLayouts": {
            "lapel-shawl:shawl-1": {
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 585,
                  "y": 600,
                  "width": 51,
                  "height": 26
                }
              },
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 377,
                  "y": 603,
                  "width": 52,
                  "height": 24
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 601.3,
                  "y": 733.8,
                  "width": 63.8,
                  "height": 32.5
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 341.3,
                  "y": 737.5,
                  "width": 65,
                  "height": 30
                }
              }
            },
            "lapel-shawl:shawl-2": {
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 581,
                  "y": 600,
                  "width": 51,
                  "height": 26
                }
              },
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 374,
                  "y": 603,
                  "width": 52,
                  "height": 24
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 596.3,
                  "y": 733.8,
                  "width": 63.8,
                  "height": 32.5
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 337.5,
                  "y": 737.5,
                  "width": 65,
                  "height": 30
                }
              }
            },
            "lapel-shawl:shawl-3": {
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 583,
                  "y": 600,
                  "width": 48,
                  "height": 26
                }
              },
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 374,
                  "y": 603,
                  "width": 51,
                  "height": 24
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 598.8,
                  "y": 733.8,
                  "width": 60,
                  "height": 32.5
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 337.5,
                  "y": 737.5,
                  "width": 63.8,
                  "height": 30
                }
              }
            },
            "lapel-shawl:shawl-4": {
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 581,
                  "y": 598,
                  "width": 51,
                  "height": 26
                }
              },
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 376,
                  "y": 603,
                  "width": 52,
                  "height": 24
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 596.3,
                  "y": 731.3,
                  "width": 63.8,
                  "height": 32.5
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 340,
                  "y": 737.5,
                  "width": 65,
                  "height": 30
                }
              }
            },
            "lapel-shawl:shawl-5": {
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 582,
                  "y": 600,
                  "width": 51,
                  "height": 26
                }
              },
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 372,
                  "y": 603,
                  "width": 52,
                  "height": 24
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 597.5,
                  "y": 733.8,
                  "width": 63.8,
                  "height": 32.5
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 335,
                  "y": 737.5,
                  "width": 65,
                  "height": 30
                }
              }
            },
            "lapel-shawl:shawl-6": {
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 584,
                  "y": 598,
                  "width": 51,
                  "height": 26
                }
              },
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 374,
                  "y": 604,
                  "width": 52,
                  "height": 24
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 600,
                  "y": 731.3,
                  "width": 63.8,
                  "height": 32.5
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 337.5,
                  "y": 738.8,
                  "width": 65,
                  "height": 30
                }
              }
            },
            "lapel-shawl:shawl-7": {
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 579,
                  "y": 601,
                  "width": 51,
                  "height": 26
                }
              },
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 374,
                  "y": 603,
                  "width": 52,
                  "height": 24
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 593.8,
                  "y": 735,
                  "width": 63.8,
                  "height": 32.5
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 337.5,
                  "y": 737.5,
                  "width": 65,
                  "height": 30
                }
              }
            },
            "lapel-notch:notch-1": {
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 375,
                  "y": 596,
                  "width": 50,
                  "height": 26
                },
                "visible": true
              },
              "pocket-front-left-2": {
                "type": "position",
                "geometry": {
                  "x": 606,
                  "y": 501,
                  "width": 88,
                  "height": 30
                },
                "visible": false
              },
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 574,
                  "y": 592,
                  "width": 57,
                  "height": 28
                },
                "visible": true
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 338.8,
                  "y": 728.8,
                  "width": 62.5,
                  "height": 32.5
                },
                "visible": true
              },
              "pocket-product-left-2": {
                "type": "position",
                "geometry": {
                  "x": 627.5,
                  "y": 610,
                  "width": 110,
                  "height": 37.5
                },
                "visible": false
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 587.5,
                  "y": 723.8,
                  "width": 71.3,
                  "height": 35
                },
                "visible": true
              }
            },
            "lapel-notch:notch-2": {
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 377,
                  "y": 595,
                  "width": 50,
                  "height": 26
                },
                "visible": true
              },
              "pocket-front-left-2": {
                "type": "position",
                "geometry": {
                  "x": 606,
                  "y": 501,
                  "width": 88,
                  "height": 30
                },
                "visible": false
              },
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 565,
                  "y": 592,
                  "width": 57,
                  "height": 28
                },
                "visible": true
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 341.3,
                  "y": 727.5,
                  "width": 62.5,
                  "height": 32.5
                },
                "visible": true
              },
              "pocket-product-left-2": {
                "type": "position",
                "geometry": {
                  "x": 627.5,
                  "y": 610,
                  "width": 110,
                  "height": 37.5
                },
                "visible": false
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 576.3,
                  "y": 723.8,
                  "width": 71.3,
                  "height": 35
                },
                "visible": true
              }
            },
            "lapel-notch:notch-3": {
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 371,
                  "y": 598,
                  "width": 50,
                  "height": 26
                },
                "visible": true
              },
              "pocket-front-left-2": {
                "type": "position",
                "geometry": {
                  "x": 606,
                  "y": 501,
                  "width": 88,
                  "height": 30
                },
                "visible": false
              },
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 572,
                  "y": 588,
                  "width": 57,
                  "height": 28
                },
                "visible": true
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 333.8,
                  "y": 731.3,
                  "width": 62.5,
                  "height": 32.5
                },
                "visible": true
              },
              "pocket-product-left-2": {
                "type": "position",
                "geometry": {
                  "x": 627.5,
                  "y": 610,
                  "width": 110,
                  "height": 37.5
                },
                "visible": false
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 585,
                  "y": 718.8,
                  "width": 71.3,
                  "height": 35
                },
                "visible": true
              }
            },
            "lapel-notch:notch-4": {
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 378,
                  "y": 590,
                  "width": 50,
                  "height": 26
                },
                "visible": true
              },
              "pocket-front-left-2": {
                "type": "position",
                "geometry": {
                  "x": 606,
                  "y": 501,
                  "width": 88,
                  "height": 30
                },
                "visible": false
              },
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 573,
                  "y": 583,
                  "width": 57,
                  "height": 28
                },
                "visible": true
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 342.5,
                  "y": 721.3,
                  "width": 62.5,
                  "height": 32.5
                },
                "visible": true
              },
              "pocket-product-left-2": {
                "type": "position",
                "geometry": {
                  "x": 627.5,
                  "y": 610,
                  "width": 110,
                  "height": 37.5
                },
                "visible": false
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 586.3,
                  "y": 712.5,
                  "width": 71.3,
                  "height": 35
                },
                "visible": true
              }
            },
            "lapel-notch:notch-5": {
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 379,
                  "y": 596,
                  "width": 50,
                  "height": 26
                },
                "visible": true
              },
              "pocket-front-left-2": {
                "type": "position",
                "geometry": {
                  "x": 606,
                  "y": 501,
                  "width": 88,
                  "height": 30
                },
                "visible": false
              },
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 573,
                  "y": 590,
                  "width": 57,
                  "height": 28
                },
                "visible": true
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 343.8,
                  "y": 728.8,
                  "width": 62.5,
                  "height": 32.5
                },
                "visible": true
              },
              "pocket-product-left-2": {
                "type": "position",
                "geometry": {
                  "x": 627.5,
                  "y": 610,
                  "width": 110,
                  "height": 37.5
                },
                "visible": false
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 586.3,
                  "y": 721.3,
                  "width": 71.3,
                  "height": 35
                },
                "visible": true
              }
            },
            "coat-style:mandarin": {
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 565,
                  "y": 586,
                  "width": 62
                }
              },
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 383,
                  "y": 594,
                  "width": 63
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 576.3,
                  "y": 716.3,
                  "width": 77.5
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 348.8,
                  "y": 726.3,
                  "width": 78.8
                }
              }
            },
            "lapel-notch:single-breasted-notch-slim": {
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 384,
                  "y": 596,
                  "width": 50,
                  "height": 26
                },
                "visible": true
              },
              "pocket-front-left-2": {
                "type": "position",
                "geometry": {
                  "x": 606,
                  "y": 501,
                  "width": 88,
                  "height": 30
                },
                "visible": false
              },
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 568,
                  "y": 594,
                  "width": 57,
                  "height": 28
                },
                "visible": true
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 350,
                  "y": 728.8,
                  "width": 62.5,
                  "height": 32.5
                },
                "visible": true
              },
              "pocket-product-left-2": {
                "type": "position",
                "geometry": {
                  "x": 627.5,
                  "y": 610,
                  "width": 110,
                  "height": 37.5
                },
                "visible": false
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 580,
                  "y": 726.3,
                  "width": 71.3,
                  "height": 35
                },
                "visible": true
              }
            },
            "lapel-notch:single-breasted-notch-wide": {
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 389,
                  "y": 599,
                  "width": 50,
                  "height": 26
                },
                "visible": true
              },
              "pocket-front-left-2": {
                "type": "position",
                "geometry": {
                  "x": 606,
                  "y": 501,
                  "width": 88,
                  "height": 30
                },
                "visible": false
              },
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 568,
                  "y": 594,
                  "width": 55,
                  "height": 27
                },
                "visible": true
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 356.3,
                  "y": 732.5,
                  "width": 62.5,
                  "height": 32.5
                },
                "visible": true
              },
              "pocket-product-left-2": {
                "type": "position",
                "geometry": {
                  "x": 627.5,
                  "y": 610,
                  "width": 110,
                  "height": 37.5
                },
                "visible": false
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 580,
                  "y": 726.3,
                  "width": 68.8,
                  "height": 33.8
                },
                "visible": true
              }
            },
            "lapel-notch:single-breasted-shawl-standard": {
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 376,
                  "y": 602,
                  "width": 52,
                  "height": 27
                },
                "visible": true
              },
              "pocket-front-left-2": {
                "type": "position",
                "geometry": {
                  "x": 606,
                  "y": 501,
                  "width": 88,
                  "height": 30
                },
                "visible": false
              },
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 569,
                  "y": 600,
                  "width": 57,
                  "height": 28
                },
                "visible": true
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 340,
                  "y": 736.3,
                  "width": 65,
                  "height": 33.8
                },
                "visible": true
              },
              "pocket-product-left-2": {
                "type": "position",
                "geometry": {
                  "x": 627.5,
                  "y": 610,
                  "width": 110,
                  "height": 37.5
                },
                "visible": false
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 581.3,
                  "y": 733.8,
                  "width": 71.3,
                  "height": 35
                },
                "visible": true
              }
            },
            "lapel-notch:single-breasted-shawl-wide": {
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 381,
                  "y": 596,
                  "width": 50,
                  "height": 26
                },
                "visible": true
              },
              "pocket-front-left-2": {
                "type": "position",
                "geometry": {
                  "x": 606,
                  "y": 501,
                  "width": 88,
                  "height": 30
                },
                "visible": false
              },
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 565,
                  "y": 592,
                  "width": 57,
                  "height": 28
                },
                "visible": true
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 346.3,
                  "y": 728.8,
                  "width": 62.5,
                  "height": 32.5
                },
                "visible": true
              },
              "pocket-product-left-2": {
                "type": "position",
                "geometry": {
                  "x": 627.5,
                  "y": 610,
                  "width": 110,
                  "height": 37.5
                },
                "visible": false
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 576.3,
                  "y": 723.8,
                  "width": 71.3,
                  "height": 35
                },
                "visible": true
              }
            },
            "lapel-shawl:double-breasted-notch-standard": {
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 576,
                  "y": 598,
                  "width": 52,
                  "height": 26
                }
              },
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 374,
                  "y": 608,
                  "width": 54,
                  "height": 26
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 590,
                  "y": 731.3,
                  "width": 65,
                  "height": 32.5
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 337.5,
                  "y": 743.8,
                  "width": 67.5,
                  "height": 32.5
                }
              }
            },
            "lapel-shawl:double-breasted-notch-wide": {
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 578,
                  "y": 603,
                  "width": 50,
                  "height": 28
                }
              },
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 381,
                  "y": 612,
                  "width": 52,
                  "height": 28
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 592.5,
                  "y": 737.5,
                  "width": 62.5,
                  "height": 35
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 346.3,
                  "y": 748.8,
                  "width": 65,
                  "height": 35
                }
              }
            }
          },
          "lockedNodeIds": [
            "coat-front"
          ]
        },
        {
          "id": "pocket-patched",
          "groupId": "coat-pocket-style",
          "name": "Patched",
          "priceDelta": 0,
          "updates": {
            "pocket-front-left-1": {
              "type": "both",
              "image": "/customizer/patched-left.png",
              "visible": true,
              "geometry": {
                "x": 618,
                "y": 532,
                "width": 64,
                "height": 76
              }
            },
            "pocket-front-left-2": {
              "type": "both",
              "image": "/customizer/patched-left.png",
              "visible": false,
              "geometry": {
                "x": 618,
                "y": 478,
                "width": 64,
                "height": 76
              }
            },
            "pocket-front-right-1": {
              "type": "both",
              "image": "/customizer/pathed-right.png",
              "visible": true,
              "geometry": {
                "x": 338,
                "y": 532,
                "width": 64,
                "height": 76
              }
            },
            "pocket-product-left-1": {
              "type": "both",
              "image": "/customizer/patched-left.png",
              "visible": true,
              "geometry": {
                "x": 642.5,
                "y": 648.8,
                "width": 80,
                "height": 95
              }
            },
            "pocket-product-left-2": {
              "type": "both",
              "image": "/customizer/patched-left.png",
              "visible": false,
              "geometry": {
                "x": 642.5,
                "y": 581.3,
                "width": 80,
                "height": 95
              }
            },
            "pocket-product-right-1": {
              "type": "both",
              "image": "/customizer/pathed-right.png",
              "visible": true,
              "geometry": {
                "x": 292.5,
                "y": 648.8,
                "width": 80,
                "height": 95
              }
            },
            "pants-front": {
              "type": "position",
              "geometry": {
                "x": 315,
                "y": 629,
                "width": 371,
                "height": 701
              }
            }
          },
          "pocketLayouts": {
            "lapel-shawl:shawl-1": {
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 579,
                  "y": 601,
                  "width": 59,
                  "height": 75
                }
              },
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 367,
                  "y": 608,
                  "width": 60,
                  "height": 78
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 593.8,
                  "y": 735,
                  "width": 73.8,
                  "height": 93.8
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 328.8,
                  "y": 743.8,
                  "width": 75,
                  "height": 97.5
                }
              }
            },
            "lapel-shawl:shawl-2": {
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 581,
                  "y": 601,
                  "width": 57,
                  "height": 73
                }
              },
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 367,
                  "y": 608,
                  "width": 56,
                  "height": 75
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 596.3,
                  "y": 735,
                  "width": 71.3,
                  "height": 91.3
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 328.8,
                  "y": 743.8,
                  "width": 70,
                  "height": 93.8
                }
              }
            },
            "lapel-shawl:shawl-3": {
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 579,
                  "y": 601,
                  "width": 59,
                  "height": 75
                }
              },
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 367,
                  "y": 608,
                  "width": 60,
                  "height": 78
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 593.8,
                  "y": 735,
                  "width": 73.8,
                  "height": 93.8
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 328.8,
                  "y": 743.8,
                  "width": 75,
                  "height": 97.5
                }
              }
            },
            "lapel-shawl:shawl-4": {
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 584,
                  "y": 601,
                  "width": 56,
                  "height": 75
                }
              },
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 373,
                  "y": 607,
                  "width": 54,
                  "height": 77
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 600,
                  "y": 735,
                  "width": 70,
                  "height": 93.8
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 336.3,
                  "y": 742.5,
                  "width": 67.5,
                  "height": 96.3
                }
              }
            },
            "lapel-shawl:shawl-5": {
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 580,
                  "y": 605,
                  "width": 59,
                  "height": 75
                }
              },
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 368,
                  "y": 613,
                  "width": 58,
                  "height": 77
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 595,
                  "y": 740,
                  "width": 73.8,
                  "height": 93.8
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 330,
                  "y": 750,
                  "width": 72.5,
                  "height": 96.3
                }
              }
            },
            "lapel-shawl:shawl-6": {
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 585,
                  "y": 603,
                  "width": 57,
                  "height": 74
                }
              },
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 368,
                  "y": 607,
                  "width": 58,
                  "height": 78
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 601.3,
                  "y": 737.5,
                  "width": 71.3,
                  "height": 92.5
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 330,
                  "y": 742.5,
                  "width": 72.5,
                  "height": 97.5
                }
              }
            },
            "lapel-shawl:shawl-7": {
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 580,
                  "y": 603,
                  "width": 54,
                  "height": 72
                }
              },
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 370,
                  "y": 609,
                  "width": 56,
                  "height": 74
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 595,
                  "y": 737.5,
                  "width": 67.5,
                  "height": 90
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 332.5,
                  "y": 745,
                  "width": 70,
                  "height": 92.5
                }
              }
            },
            "lapel-notch:notch-1": {
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 371,
                  "y": 610,
                  "width": 52,
                  "height": 68
                },
                "visible": true
              },
              "pocket-front-left-2": {
                "type": "position",
                "geometry": {
                  "x": 618,
                  "y": 478,
                  "width": 64,
                  "height": 76
                },
                "visible": false
              },
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 580,
                  "y": 600,
                  "width": 53,
                  "height": 67
                },
                "visible": true
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 333.8,
                  "y": 746.3,
                  "width": 65,
                  "height": 85
                },
                "visible": true
              },
              "pocket-product-left-2": {
                "type": "position",
                "geometry": {
                  "x": 642.5,
                  "y": 581.3,
                  "width": 80,
                  "height": 95
                },
                "visible": false
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 595,
                  "y": 733.8,
                  "width": 66.3,
                  "height": 83.8
                },
                "visible": true
              }
            },
            "lapel-notch:notch-2": {
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 377,
                  "y": 609,
                  "width": 52,
                  "height": 68
                },
                "visible": true
              },
              "pocket-front-left-2": {
                "type": "position",
                "geometry": {
                  "x": 618,
                  "y": 478,
                  "width": 64,
                  "height": 76
                },
                "visible": false
              },
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 579,
                  "y": 601,
                  "width": 53,
                  "height": 67
                },
                "visible": true
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 341.3,
                  "y": 745,
                  "width": 65,
                  "height": 85
                },
                "visible": true
              },
              "pocket-product-left-2": {
                "type": "position",
                "geometry": {
                  "x": 642.5,
                  "y": 581.3,
                  "width": 80,
                  "height": 95
                },
                "visible": false
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 593.8,
                  "y": 735,
                  "width": 66.3,
                  "height": 83.8
                },
                "visible": true
              }
            },
            "lapel-notch:notch-3": {
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 364,
                  "y": 610,
                  "width": 52,
                  "height": 68
                },
                "visible": true
              },
              "pocket-front-left-2": {
                "type": "position",
                "geometry": {
                  "x": 618,
                  "y": 478,
                  "width": 64,
                  "height": 76
                },
                "visible": false
              },
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 581,
                  "y": 600,
                  "width": 53,
                  "height": 67
                },
                "visible": true
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 325,
                  "y": 746.3,
                  "width": 65,
                  "height": 85
                },
                "visible": true
              },
              "pocket-product-left-2": {
                "type": "position",
                "geometry": {
                  "x": 642.5,
                  "y": 581.3,
                  "width": 80,
                  "height": 95
                },
                "visible": false
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 596.3,
                  "y": 733.8,
                  "width": 66.3,
                  "height": 83.8
                },
                "visible": true
              }
            },
            "lapel-notch:notch-4": {
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 370,
                  "y": 607,
                  "width": 52,
                  "height": 68
                },
                "visible": true
              },
              "pocket-front-left-2": {
                "type": "position",
                "geometry": {
                  "x": 618,
                  "y": 478,
                  "width": 64,
                  "height": 76
                },
                "visible": false
              },
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 584,
                  "y": 598,
                  "width": 53,
                  "height": 67
                },
                "visible": true
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 332.5,
                  "y": 742.5,
                  "width": 65,
                  "height": 85
                },
                "visible": true
              },
              "pocket-product-left-2": {
                "type": "position",
                "geometry": {
                  "x": 642.5,
                  "y": 581.3,
                  "width": 80,
                  "height": 95
                },
                "visible": false
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 600,
                  "y": 731.3,
                  "width": 66.3,
                  "height": 83.8
                },
                "visible": true
              }
            },
            "lapel-notch:notch-5": {
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 372,
                  "y": 611,
                  "width": 52,
                  "height": 68
                },
                "visible": true
              },
              "pocket-front-left-2": {
                "type": "position",
                "geometry": {
                  "x": 618,
                  "y": 478,
                  "width": 64,
                  "height": 76
                },
                "visible": false
              },
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 580,
                  "y": 600,
                  "width": 53,
                  "height": 67
                },
                "visible": true
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 335,
                  "y": 747.5,
                  "width": 65,
                  "height": 85
                },
                "visible": true
              },
              "pocket-product-left-2": {
                "type": "position",
                "geometry": {
                  "x": 642.5,
                  "y": 581.3,
                  "width": 80,
                  "height": 95
                },
                "visible": false
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 595,
                  "y": 733.8,
                  "width": 66.3,
                  "height": 83.8
                },
                "visible": true
              }
            },
            "coat-style:mandarin": {
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 374,
                  "y": 616,
                  "width": 48,
                  "height": 62
                }
              },
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 584,
                  "y": 603,
                  "width": 50,
                  "height": 65
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 337.5,
                  "y": 753.8,
                  "width": 60,
                  "height": 77.5
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 600,
                  "y": 737.5,
                  "width": 62.5,
                  "height": 81.3
                }
              }
            },
            "lapel-notch:single-breasted-notch-slim": {
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 376,
                  "y": 608,
                  "width": 52,
                  "height": 68
                },
                "visible": true
              },
              "pocket-front-left-2": {
                "type": "position",
                "geometry": {
                  "x": 618,
                  "y": 478,
                  "width": 64,
                  "height": 76
                },
                "visible": false
              },
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 578,
                  "y": 602,
                  "width": 53,
                  "height": 67
                },
                "visible": true
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 340,
                  "y": 743.8,
                  "width": 65,
                  "height": 85
                },
                "visible": true
              },
              "pocket-product-left-2": {
                "type": "position",
                "geometry": {
                  "x": 642.5,
                  "y": 581.3,
                  "width": 80,
                  "height": 95
                },
                "visible": false
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 592.5,
                  "y": 736.3,
                  "width": 66.3,
                  "height": 83.8
                },
                "visible": true
              }
            },
            "lapel-notch:single-breasted-notch-wide": {
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 378,
                  "y": 610,
                  "width": 52,
                  "height": 68
                },
                "visible": true
              },
              "pocket-front-left-2": {
                "type": "position",
                "geometry": {
                  "x": 618,
                  "y": 478,
                  "width": 64,
                  "height": 76
                },
                "visible": false
              },
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 579,
                  "y": 604,
                  "width": 53,
                  "height": 67
                },
                "visible": true
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 342.5,
                  "y": 746.3,
                  "width": 65,
                  "height": 85
                },
                "visible": true
              },
              "pocket-product-left-2": {
                "type": "position",
                "geometry": {
                  "x": 642.5,
                  "y": 581.3,
                  "width": 80,
                  "height": 95
                },
                "visible": false
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 593.8,
                  "y": 738.8,
                  "width": 66.3,
                  "height": 83.8
                },
                "visible": true
              }
            },
            "lapel-notch:single-breasted-shawl-standard": {
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 369,
                  "y": 610,
                  "width": 52,
                  "height": 68
                },
                "visible": true
              },
              "pocket-front-left-2": {
                "type": "position",
                "geometry": {
                  "x": 618,
                  "y": 478,
                  "width": 64,
                  "height": 76
                },
                "visible": false
              },
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 578,
                  "y": 606,
                  "width": 53,
                  "height": 67
                },
                "visible": true
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 331.3,
                  "y": 746.3,
                  "width": 65,
                  "height": 85
                },
                "visible": true
              },
              "pocket-product-left-2": {
                "type": "position",
                "geometry": {
                  "x": 642.5,
                  "y": 581.3,
                  "width": 80,
                  "height": 95
                },
                "visible": false
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 592.5,
                  "y": 741.3,
                  "width": 66.3,
                  "height": 83.8
                },
                "visible": true
              }
            },
            "lapel-notch:single-breasted-shawl-wide": {
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 370,
                  "y": 608,
                  "width": 52,
                  "height": 68
                },
                "visible": true
              },
              "pocket-front-left-2": {
                "type": "position",
                "geometry": {
                  "x": 618,
                  "y": 478,
                  "width": 64,
                  "height": 76
                },
                "visible": false
              },
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 579,
                  "y": 599,
                  "width": 52,
                  "height": 67
                },
                "visible": true
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 332.5,
                  "y": 743.8,
                  "width": 65,
                  "height": 85
                },
                "visible": true
              },
              "pocket-product-left-2": {
                "type": "position",
                "geometry": {
                  "x": 642.5,
                  "y": 581.3,
                  "width": 80,
                  "height": 95
                },
                "visible": false
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 593.8,
                  "y": 732.5,
                  "width": 65,
                  "height": 83.8
                },
                "visible": true
              }
            },
            "lapel-shawl:double-breasted-notch-standard": {
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 371,
                  "y": 614,
                  "width": 48,
                  "height": 64
                }
              },
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 589,
                  "y": 608,
                  "width": 46,
                  "height": 66
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 333.8,
                  "y": 751.3,
                  "width": 60,
                  "height": 80
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 606.3,
                  "y": 743.8,
                  "width": 57.5,
                  "height": 82.5
                }
              }
            },
            "lapel-shawl:double-breasted-notch-wide": {
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 367,
                  "y": 636,
                  "width": 50,
                  "height": 71
                }
              },
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 589,
                  "y": 627,
                  "width": 52,
                  "height": 73
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 328.8,
                  "y": 778.8,
                  "width": 62.5,
                  "height": 88.8
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 606.3,
                  "y": 767.5,
                  "width": 65,
                  "height": 91.3
                }
              }
            }
          },
          "lockedNodeIds": [
            "coat-front"
          ]
        },
        {
          "id": "pocket-with-flap-x3",
          "groupId": "coat-pocket-style",
          "name": "With flap x3",
          "priceDelta": 0,
          "updates": {
            "pocket-front-left-1": {
              "type": "both",
              "image": "/customizer/with-flap-left.png",
              "visible": true,
              "geometry": {
                "x": 606,
                "y": 547,
                "width": 88,
                "height": 46
              }
            },
            "pocket-front-left-2": {
              "type": "both",
              "image": "/customizer/with-flap-left.png",
              "visible": true,
              "geometry": {
                "x": 606,
                "y": 493,
                "width": 88,
                "height": 46
              }
            },
            "pocket-front-right-1": {
              "type": "both",
              "image": "/customizer/with-flap-right.png",
              "visible": true,
              "geometry": {
                "x": 326,
                "y": 547,
                "width": 88,
                "height": 46
              }
            },
            "pocket-product-left-1": {
              "type": "both",
              "image": "/customizer/with-flap-left.png",
              "visible": true,
              "geometry": {
                "x": 627.5,
                "y": 667.5,
                "width": 110,
                "height": 57.5
              }
            },
            "pocket-product-left-2": {
              "type": "both",
              "image": "/customizer/with-flap-left.png",
              "visible": true,
              "geometry": {
                "x": 627.5,
                "y": 600,
                "width": 110,
                "height": 57.5
              }
            },
            "pocket-product-right-1": {
              "type": "both",
              "image": "/customizer/with-flap-right.png",
              "visible": true,
              "geometry": {
                "x": 277.5,
                "y": 667.5,
                "width": 110,
                "height": 57.5
              }
            },
            "pants-front": {
              "type": "position",
              "geometry": {
                "x": 308,
                "y": 641,
                "width": 492,
                "height": 675
              }
            }
          },
          "pocketLayouts": {
            "lapel-shawl:shawl-1": {
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 589,
                  "y": 599,
                  "width": 46,
                  "height": 36
                }
              },
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 369,
                  "y": 610,
                  "width": 49,
                  "height": 37
                }
              },
              "pocket-front-left-2": {
                "type": "position",
                "geometry": {
                  "x": 379,
                  "y": 557,
                  "width": 49,
                  "height": 38
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 606.3,
                  "y": 732.5,
                  "width": 57.5,
                  "height": 45
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 331.3,
                  "y": 746.3,
                  "width": 61.3,
                  "height": 46.3
                }
              },
              "pocket-product-left-2": {
                "type": "position",
                "geometry": {
                  "x": 343.8,
                  "y": 680,
                  "width": 61.3,
                  "height": 47.5
                }
              }
            },
            "lapel-shawl:shawl-2": {
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 587,
                  "y": 599,
                  "width": 47,
                  "height": 38
                }
              },
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 369,
                  "y": 610,
                  "width": 49,
                  "height": 37
                }
              },
              "pocket-front-left-2": {
                "type": "position",
                "geometry": {
                  "x": 382,
                  "y": 557,
                  "width": 49,
                  "height": 38
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 603.8,
                  "y": 732.5,
                  "width": 58.8,
                  "height": 47.5
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 331.3,
                  "y": 746.3,
                  "width": 61.3,
                  "height": 46.3
                }
              },
              "pocket-product-left-2": {
                "type": "position",
                "geometry": {
                  "x": 347.5,
                  "y": 680,
                  "width": 61.3,
                  "height": 47.5
                }
              }
            },
            "lapel-shawl:shawl-3": {
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 586,
                  "y": 599,
                  "width": 46,
                  "height": 36
                }
              },
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 368,
                  "y": 610,
                  "width": 49,
                  "height": 37
                }
              },
              "pocket-front-left-2": {
                "type": "position",
                "geometry": {
                  "x": 381,
                  "y": 555,
                  "width": 49,
                  "height": 38
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 602.5,
                  "y": 732.5,
                  "width": 57.5,
                  "height": 45
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 330,
                  "y": 746.3,
                  "width": 61.3,
                  "height": 46.3
                }
              },
              "pocket-product-left-2": {
                "type": "position",
                "geometry": {
                  "x": 346.3,
                  "y": 677.5,
                  "width": 61.3,
                  "height": 47.5
                }
              }
            },
            "lapel-shawl:shawl-4": {
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 591,
                  "y": 602,
                  "width": 41,
                  "height": 37
                }
              },
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 371,
                  "y": 612,
                  "width": 49,
                  "height": 37
                }
              },
              "pocket-front-left-2": {
                "type": "position",
                "geometry": {
                  "x": 383,
                  "y": 556,
                  "width": 49,
                  "height": 38
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 608.8,
                  "y": 736.3,
                  "width": 51.3,
                  "height": 46.3
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 333.8,
                  "y": 748.8,
                  "width": 61.3,
                  "height": 46.3
                }
              },
              "pocket-product-left-2": {
                "type": "position",
                "geometry": {
                  "x": 348.8,
                  "y": 678.8,
                  "width": 61.3,
                  "height": 47.5
                }
              }
            },
            "lapel-shawl:shawl-5": {
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 588,
                  "y": 601,
                  "width": 46,
                  "height": 37
                }
              },
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 367,
                  "y": 611,
                  "width": 49,
                  "height": 37
                }
              },
              "pocket-front-left-2": {
                "type": "position",
                "geometry": {
                  "x": 379,
                  "y": 557,
                  "width": 49,
                  "height": 38
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 605,
                  "y": 735,
                  "width": 57.5,
                  "height": 46.3
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 328.8,
                  "y": 747.5,
                  "width": 61.3,
                  "height": 46.3
                }
              },
              "pocket-product-left-2": {
                "type": "position",
                "geometry": {
                  "x": 343.8,
                  "y": 680,
                  "width": 61.3,
                  "height": 47.5
                }
              }
            },
            "lapel-shawl:shawl-6": {
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 590,
                  "y": 609,
                  "width": 46,
                  "height": 36
                }
              },
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 369,
                  "y": 610,
                  "width": 49,
                  "height": 37
                }
              },
              "pocket-front-left-2": {
                "type": "position",
                "geometry": {
                  "x": 381,
                  "y": 556,
                  "width": 49,
                  "height": 38
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 607.5,
                  "y": 745,
                  "width": 57.5,
                  "height": 45
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 331.3,
                  "y": 746.3,
                  "width": 61.3,
                  "height": 46.3
                }
              },
              "pocket-product-left-2": {
                "type": "position",
                "geometry": {
                  "x": 346.3,
                  "y": 678.8,
                  "width": 61.3,
                  "height": 47.5
                }
              }
            },
            "lapel-shawl:shawl-7": {
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 584,
                  "y": 602,
                  "width": 46,
                  "height": 36
                }
              },
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 368,
                  "y": 613,
                  "width": 49,
                  "height": 37
                }
              },
              "pocket-front-left-2": {
                "type": "position",
                "geometry": {
                  "x": 379,
                  "y": 555,
                  "width": 49,
                  "height": 39
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 600,
                  "y": 736.3,
                  "width": 57.5,
                  "height": 45
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 330,
                  "y": 750,
                  "width": 61.3,
                  "height": 46.3
                }
              },
              "pocket-product-left-2": {
                "type": "position",
                "geometry": {
                  "x": 343.8,
                  "y": 677.5,
                  "width": 61.3,
                  "height": 48.8
                }
              }
            },
            "lapel-notch:notch-1": {
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 371,
                  "y": 595,
                  "width": 56,
                  "height": 40
                },
                "visible": true
              },
              "pocket-front-left-2": {
                "type": "position",
                "geometry": {
                  "x": 381,
                  "y": 533,
                  "width": 56,
                  "height": 45
                },
                "visible": true
              },
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 580,
                  "y": 590,
                  "width": 50,
                  "height": 44
                },
                "visible": true
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 333.8,
                  "y": 727.5,
                  "width": 70,
                  "height": 50
                },
                "visible": true
              },
              "pocket-product-left-2": {
                "type": "position",
                "geometry": {
                  "x": 346.3,
                  "y": 650,
                  "width": 70,
                  "height": 56.3
                },
                "visible": true
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 595,
                  "y": 721.3,
                  "width": 62.5,
                  "height": 55
                },
                "visible": true
              }
            },
            "lapel-notch:notch-2": {
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 371,
                  "y": 605,
                  "width": 56,
                  "height": 40
                },
                "visible": true
              },
              "pocket-front-left-2": {
                "type": "position",
                "geometry": {
                  "x": 385,
                  "y": 531,
                  "width": 56,
                  "height": 45
                },
                "visible": true
              },
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 576,
                  "y": 599,
                  "width": 50,
                  "height": 44
                },
                "visible": true
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 333.8,
                  "y": 740,
                  "width": 70,
                  "height": 50
                },
                "visible": true
              },
              "pocket-product-left-2": {
                "type": "position",
                "geometry": {
                  "x": 351.3,
                  "y": 647.5,
                  "width": 70,
                  "height": 56.3
                },
                "visible": true
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 590,
                  "y": 732.5,
                  "width": 62.5,
                  "height": 55
                },
                "visible": true
              }
            },
            "lapel-notch:notch-3": {
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 367,
                  "y": 599,
                  "width": 56,
                  "height": 40
                },
                "visible": true
              },
              "pocket-front-left-2": {
                "type": "position",
                "geometry": {
                  "x": 378,
                  "y": 535,
                  "width": 56,
                  "height": 45
                },
                "visible": true
              },
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 579,
                  "y": 590,
                  "width": 50,
                  "height": 44
                },
                "visible": true
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 328.8,
                  "y": 732.5,
                  "width": 70,
                  "height": 50
                },
                "visible": true
              },
              "pocket-product-left-2": {
                "type": "position",
                "geometry": {
                  "x": 342.5,
                  "y": 652.5,
                  "width": 70,
                  "height": 56.3
                },
                "visible": true
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 593.8,
                  "y": 721.3,
                  "width": 62.5,
                  "height": 55
                },
                "visible": true
              }
            },
            "lapel-notch:notch-4": {
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 371,
                  "y": 595,
                  "width": 56,
                  "height": 40
                },
                "visible": true
              },
              "pocket-front-left-2": {
                "type": "position",
                "geometry": {
                  "x": 381,
                  "y": 534,
                  "width": 56,
                  "height": 45
                },
                "visible": true
              },
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 582,
                  "y": 591,
                  "width": 50,
                  "height": 44
                },
                "visible": true
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 333.8,
                  "y": 727.5,
                  "width": 70,
                  "height": 50
                },
                "visible": true
              },
              "pocket-product-left-2": {
                "type": "position",
                "geometry": {
                  "x": 346.3,
                  "y": 651.3,
                  "width": 70,
                  "height": 56.3
                },
                "visible": true
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 597.5,
                  "y": 722.5,
                  "width": 62.5,
                  "height": 55
                },
                "visible": true
              }
            },
            "lapel-notch:notch-5": {
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 374,
                  "y": 603,
                  "width": 56,
                  "height": 40
                },
                "visible": true
              },
              "pocket-front-left-2": {
                "type": "position",
                "geometry": {
                  "x": 380,
                  "y": 532,
                  "width": 56,
                  "height": 45
                },
                "visible": true
              },
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 578,
                  "y": 590,
                  "width": 50,
                  "height": 44
                },
                "visible": true
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 337.5,
                  "y": 737.5,
                  "width": 70,
                  "height": 50
                },
                "visible": true
              },
              "pocket-product-left-2": {
                "type": "position",
                "geometry": {
                  "x": 345,
                  "y": 648.8,
                  "width": 70,
                  "height": 56.3
                },
                "visible": true
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 592.5,
                  "y": 721.3,
                  "width": 62.5,
                  "height": 55
                },
                "visible": true
              }
            },
            "coat-style:mandarin": {
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 376,
                  "y": 602,
                  "width": 60,
                  "height": 43
                }
              },
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 569,
                  "y": 590,
                  "width": 59
                }
              },
              "pocket-front-left-2": {
                "type": "position",
                "geometry": {
                  "x": 388,
                  "y": 537,
                  "width": 62,
                  "height": 43
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 340,
                  "y": 736.3,
                  "width": 75,
                  "height": 53.8
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 581.3,
                  "y": 721.3,
                  "width": 73.8
                }
              },
              "pocket-product-left-2": {
                "type": "position",
                "geometry": {
                  "x": 355,
                  "y": 655,
                  "width": 77.5,
                  "height": 53.8
                }
              }
            },
            "lapel-notch:single-breasted-notch-slim": {
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 376,
                  "y": 607,
                  "width": 56,
                  "height": 40
                },
                "visible": true
              },
              "pocket-front-left-2": {
                "type": "position",
                "geometry": {
                  "x": 385,
                  "y": 533,
                  "width": 56,
                  "height": 45
                },
                "visible": true
              },
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 578,
                  "y": 603,
                  "width": 50,
                  "height": 44
                },
                "visible": true
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 340,
                  "y": 742.5,
                  "width": 70,
                  "height": 50
                },
                "visible": true
              },
              "pocket-product-left-2": {
                "type": "position",
                "geometry": {
                  "x": 351.3,
                  "y": 650,
                  "width": 70,
                  "height": 56.3
                },
                "visible": true
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 592.5,
                  "y": 737.5,
                  "width": 62.5,
                  "height": 55
                },
                "visible": true
              }
            },
            "lapel-notch:single-breasted-notch-wide": {
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 380,
                  "y": 610,
                  "width": 56,
                  "height": 40
                },
                "visible": true
              },
              "pocket-front-left-2": {
                "type": "position",
                "geometry": {
                  "x": 392,
                  "y": 528,
                  "width": 56,
                  "height": 45
                },
                "visible": true
              },
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 576,
                  "y": 598,
                  "width": 50,
                  "height": 44
                },
                "visible": true
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 345,
                  "y": 746.3,
                  "width": 70,
                  "height": 50
                },
                "visible": true
              },
              "pocket-product-left-2": {
                "type": "position",
                "geometry": {
                  "x": 360,
                  "y": 643.8,
                  "width": 70,
                  "height": 56.3
                },
                "visible": true
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 590,
                  "y": 731.3,
                  "width": 62.5,
                  "height": 55
                },
                "visible": true
              }
            },
            "lapel-notch:single-breasted-shawl-standard": {
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 372,
                  "y": 606,
                  "width": 56,
                  "height": 40
                },
                "visible": true
              },
              "pocket-front-left-2": {
                "type": "position",
                "geometry": {
                  "x": 387,
                  "y": 536,
                  "width": 52,
                  "height": 41
                },
                "visible": true
              },
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 576,
                  "y": 600,
                  "width": 50,
                  "height": 44
                },
                "visible": true
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 335,
                  "y": 741.3,
                  "width": 70,
                  "height": 50
                },
                "visible": true
              },
              "pocket-product-left-2": {
                "type": "position",
                "geometry": {
                  "x": 353.8,
                  "y": 653.8,
                  "width": 65,
                  "height": 51.3
                },
                "visible": true
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 590,
                  "y": 733.8,
                  "width": 62.5,
                  "height": 55
                },
                "visible": true
              }
            },
            "lapel-notch:single-breasted-shawl-wide": {
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 374,
                  "y": 598,
                  "width": 56,
                  "height": 40
                },
                "visible": true
              },
              "pocket-front-left-2": {
                "type": "position",
                "geometry": {
                  "x": 390,
                  "y": 529,
                  "width": 50,
                  "height": 42
                },
                "visible": true
              },
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 575,
                  "y": 591,
                  "width": 50,
                  "height": 44
                },
                "visible": true
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 337.5,
                  "y": 731.3,
                  "width": 70,
                  "height": 50
                },
                "visible": true
              },
              "pocket-product-left-2": {
                "type": "position",
                "geometry": {
                  "x": 357.5,
                  "y": 645,
                  "width": 62.5,
                  "height": 52.5
                },
                "visible": true
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 588.8,
                  "y": 722.5,
                  "width": 62.5,
                  "height": 55
                },
                "visible": true
              }
            },
            "lapel-shawl:double-breasted-notch-standard": {
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 569,
                  "y": 602,
                  "width": 62,
                  "height": 50
                }
              },
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 368,
                  "y": 616,
                  "width": 60,
                  "height": 50
                }
              },
              "pocket-front-left-2": {
                "type": "position",
                "geometry": {
                  "x": 379,
                  "y": 549,
                  "width": 57,
                  "height": 48
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 581.3,
                  "y": 736.3,
                  "width": 77.5,
                  "height": 62.5
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 330,
                  "y": 753.8,
                  "width": 75,
                  "height": 62.5
                }
              },
              "pocket-product-left-2": {
                "type": "position",
                "geometry": {
                  "x": 343.8,
                  "y": 670,
                  "width": 71.3,
                  "height": 60
                }
              }
            },
            "lapel-shawl:double-breasted-notch-wide": {
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 578,
                  "y": 613,
                  "width": 55,
                  "height": 53
                }
              },
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 372,
                  "y": 622,
                  "width": 56,
                  "height": 51
                }
              },
              "pocket-front-left-2": {
                "type": "position",
                "geometry": {
                  "x": 384,
                  "y": 544,
                  "width": 54,
                  "height": 47
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 592.5,
                  "y": 750,
                  "width": 68.8,
                  "height": 66.3
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 335,
                  "y": 761.3,
                  "width": 70,
                  "height": 63.8
                }
              },
              "pocket-product-left-2": {
                "type": "position",
                "geometry": {
                  "x": 350,
                  "y": 663.8,
                  "width": 67.5,
                  "height": 58.8
                }
              }
            }
          },
          "lockedNodeIds": [
            "coat-front"
          ]
        },
        {
          "id": "pocket-double-welted-x3",
          "groupId": "coat-pocket-style",
          "name": "Double-welted x3",
          "priceDelta": 0,
          "updates": {
            "pocket-front-left-1": {
              "type": "both",
              "image": "/customizer/double-welted-left.png",
              "visible": true,
              "geometry": {
                "x": 606,
                "y": 555,
                "width": 88,
                "height": 30
              }
            },
            "pocket-front-left-2": {
              "type": "both",
              "image": "/customizer/double-welted-left.png",
              "visible": true,
              "geometry": {
                "x": 606,
                "y": 501,
                "width": 88,
                "height": 30
              }
            },
            "pocket-front-right-1": {
              "type": "both",
              "image": "/customizer/double-welted-right.png",
              "visible": true,
              "geometry": {
                "x": 326,
                "y": 555,
                "width": 88,
                "height": 30
              }
            },
            "pocket-product-left-1": {
              "type": "both",
              "image": "/customizer/double-welted-left.png",
              "visible": true,
              "geometry": {
                "x": 627.5,
                "y": 677.5,
                "width": 110,
                "height": 37.5
              }
            },
            "pocket-product-left-2": {
              "type": "both",
              "image": "/customizer/double-welted-left.png",
              "visible": true,
              "geometry": {
                "x": 627.5,
                "y": 610,
                "width": 110,
                "height": 37.5
              }
            },
            "pocket-product-right-1": {
              "type": "both",
              "image": "/customizer/double-welted-right.png",
              "visible": true,
              "geometry": {
                "x": 277.5,
                "y": 677.5,
                "width": 110,
                "height": 37.5
              }
            },
            "pants-front": {
              "type": "position",
              "geometry": {
                "x": 299,
                "y": 636
              }
            }
          },
          "pocketLayouts": {
            "lapel-shawl:shawl-1": {
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 580,
                  "y": 598,
                  "width": 56,
                  "height": 26
                }
              },
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 375,
                  "y": 606,
                  "width": 53
                }
              },
              "pocket-front-left-2": {
                "type": "position",
                "geometry": {
                  "x": 383,
                  "y": 563,
                  "width": 53,
                  "height": 28
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 595,
                  "y": 731.3,
                  "width": 70,
                  "height": 32.5
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 338.8,
                  "y": 741.3,
                  "width": 66.3
                }
              },
              "pocket-product-left-2": {
                "type": "position",
                "geometry": {
                  "x": 348.8,
                  "y": 687.5,
                  "width": 66.3,
                  "height": 35
                }
              }
            },
            "lapel-shawl:shawl-2": {
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 583,
                  "y": 606,
                  "width": 49,
                  "height": 27
                }
              },
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 369,
                  "y": 614,
                  "width": 52,
                  "height": 29
                }
              },
              "pocket-front-left-2": {
                "type": "position",
                "geometry": {
                  "x": 383,
                  "y": 563,
                  "width": 51,
                  "height": 27
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 598.8,
                  "y": 741.3,
                  "width": 61.3,
                  "height": 33.8
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 331.3,
                  "y": 751.3,
                  "width": 65,
                  "height": 36.3
                }
              },
              "pocket-product-left-2": {
                "type": "position",
                "geometry": {
                  "x": 348.8,
                  "y": 687.5,
                  "width": 63.8,
                  "height": 33.8
                }
              }
            },
            "lapel-shawl:shawl-3": {
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 580,
                  "y": 597,
                  "width": 51,
                  "height": 26
                }
              },
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 373,
                  "y": 607,
                  "width": 51,
                  "height": 29
                }
              },
              "pocket-front-left-2": {
                "type": "position",
                "geometry": {
                  "x": 383,
                  "y": 562,
                  "width": 48,
                  "height": 26
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 595,
                  "y": 730,
                  "width": 63.8,
                  "height": 32.5
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 336.3,
                  "y": 742.5,
                  "width": 63.8,
                  "height": 36.3
                }
              },
              "pocket-product-left-2": {
                "type": "position",
                "geometry": {
                  "x": 348.8,
                  "y": 686.3,
                  "width": 60,
                  "height": 32.5
                }
              }
            },
            "lapel-shawl:shawl-4": {
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 577,
                  "y": 598,
                  "width": 56,
                  "height": 26
                }
              },
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 375,
                  "y": 606,
                  "width": 53
                }
              },
              "pocket-front-left-2": {
                "type": "position",
                "geometry": {
                  "x": 386,
                  "y": 563,
                  "width": 53,
                  "height": 28
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 591.3,
                  "y": 731.3,
                  "width": 70,
                  "height": 32.5
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 338.8,
                  "y": 741.3,
                  "width": 66.3
                }
              },
              "pocket-product-left-2": {
                "type": "position",
                "geometry": {
                  "x": 352.5,
                  "y": 687.5,
                  "width": 66.3,
                  "height": 35
                }
              }
            },
            "lapel-shawl:shawl-5": {
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 579,
                  "y": 603,
                  "width": 54,
                  "height": 27
                }
              },
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 370,
                  "y": 609,
                  "width": 53
                }
              },
              "pocket-front-left-2": {
                "type": "position",
                "geometry": {
                  "x": 382,
                  "y": 560,
                  "width": 53,
                  "height": 28
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 593.8,
                  "y": 737.5,
                  "width": 67.5,
                  "height": 33.8
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 332.5,
                  "y": 745,
                  "width": 66.3
                }
              },
              "pocket-product-left-2": {
                "type": "position",
                "geometry": {
                  "x": 347.5,
                  "y": 683.8,
                  "width": 66.3,
                  "height": 35
                }
              }
            },
            "lapel-shawl:shawl-6": {
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 580,
                  "y": 601,
                  "width": 55,
                  "height": 26
                }
              },
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 373,
                  "y": 609,
                  "width": 53
                }
              },
              "pocket-front-left-2": {
                "type": "position",
                "geometry": {
                  "x": 383,
                  "y": 561,
                  "width": 53,
                  "height": 28
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 595,
                  "y": 735,
                  "width": 68.8,
                  "height": 32.5
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 336.3,
                  "y": 745,
                  "width": 66.3
                }
              },
              "pocket-product-left-2": {
                "type": "position",
                "geometry": {
                  "x": 348.8,
                  "y": 685,
                  "width": 66.3,
                  "height": 35
                }
              }
            },
            "lapel-shawl:shawl-7": {
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 574,
                  "y": 603,
                  "width": 56,
                  "height": 26
                }
              },
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 374,
                  "y": 607,
                  "width": 53
                }
              },
              "pocket-front-left-2": {
                "type": "position",
                "geometry": {
                  "x": 383,
                  "y": 563,
                  "width": 53,
                  "height": 28
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 587.5,
                  "y": 737.5,
                  "width": 70,
                  "height": 32.5
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 337.5,
                  "y": 742.5,
                  "width": 66.3
                }
              },
              "pocket-product-left-2": {
                "type": "position",
                "geometry": {
                  "x": 348.8,
                  "y": 687.5,
                  "width": 66.3,
                  "height": 35
                }
              }
            },
            "lapel-notch:notch-1": {
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 374,
                  "y": 596,
                  "width": 51,
                  "height": 29
                },
                "visible": true
              },
              "pocket-front-left-2": {
                "type": "position",
                "geometry": {
                  "x": 386,
                  "y": 541,
                  "width": 54,
                  "height": 26
                },
                "visible": true
              },
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 572,
                  "y": 592,
                  "width": 59,
                  "height": 28
                },
                "visible": true
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 337.5,
                  "y": 728.8,
                  "width": 63.8,
                  "height": 36.3
                },
                "visible": true
              },
              "pocket-product-left-2": {
                "type": "position",
                "geometry": {
                  "x": 352.5,
                  "y": 660,
                  "width": 67.5,
                  "height": 32.5
                },
                "visible": true
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 585,
                  "y": 723.8,
                  "width": 73.8,
                  "height": 35
                },
                "visible": true
              }
            },
            "lapel-notch:notch-2": {
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 376,
                  "y": 605,
                  "width": 51,
                  "height": 29
                },
                "visible": true
              },
              "pocket-front-left-2": {
                "type": "position",
                "geometry": {
                  "x": 391,
                  "y": 539,
                  "width": 54,
                  "height": 26
                },
                "visible": true
              },
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 570,
                  "y": 601,
                  "width": 59,
                  "height": 28
                },
                "visible": true
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 340,
                  "y": 740,
                  "width": 63.8,
                  "height": 36.3
                },
                "visible": true
              },
              "pocket-product-left-2": {
                "type": "position",
                "geometry": {
                  "x": 358.8,
                  "y": 657.5,
                  "width": 67.5,
                  "height": 32.5
                },
                "visible": true
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 582.5,
                  "y": 735,
                  "width": 73.8,
                  "height": 35
                },
                "visible": true
              }
            },
            "lapel-notch:notch-3": {
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 372,
                  "y": 595,
                  "width": 51,
                  "height": 29
                },
                "visible": true
              },
              "pocket-front-left-2": {
                "type": "position",
                "geometry": {
                  "x": 383,
                  "y": 536,
                  "width": 54,
                  "height": 26
                },
                "visible": true
              },
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 569,
                  "y": 588,
                  "width": 59,
                  "height": 28
                },
                "visible": true
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 335,
                  "y": 727.5,
                  "width": 63.8,
                  "height": 36.3
                },
                "visible": true
              },
              "pocket-product-left-2": {
                "type": "position",
                "geometry": {
                  "x": 348.8,
                  "y": 653.8,
                  "width": 67.5,
                  "height": 32.5
                },
                "visible": true
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 581.3,
                  "y": 718.8,
                  "width": 73.8,
                  "height": 35
                },
                "visible": true
              }
            },
            "lapel-notch:notch-4": {
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 377,
                  "y": 594,
                  "width": 51,
                  "height": 29
                },
                "visible": true
              },
              "pocket-front-left-2": {
                "type": "position",
                "geometry": {
                  "x": 387,
                  "y": 539,
                  "width": 54,
                  "height": 26
                },
                "visible": true
              },
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 572,
                  "y": 587,
                  "width": 59,
                  "height": 28
                },
                "visible": true
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 341.3,
                  "y": 726.3,
                  "width": 63.8,
                  "height": 36.3
                },
                "visible": true
              },
              "pocket-product-left-2": {
                "type": "position",
                "geometry": {
                  "x": 353.8,
                  "y": 657.5,
                  "width": 67.5,
                  "height": 32.5
                },
                "visible": true
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 585,
                  "y": 717.5,
                  "width": 73.8,
                  "height": 35
                },
                "visible": true
              }
            },
            "lapel-notch:notch-5": {
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 378,
                  "y": 598,
                  "width": 51,
                  "height": 29
                },
                "visible": true
              },
              "pocket-front-left-2": {
                "type": "position",
                "geometry": {
                  "x": 388,
                  "y": 540,
                  "width": 54,
                  "height": 26
                },
                "visible": true
              },
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 571,
                  "y": 591,
                  "width": 59,
                  "height": 28
                },
                "visible": true
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 342.5,
                  "y": 731.3,
                  "width": 63.8,
                  "height": 36.3
                },
                "visible": true
              },
              "pocket-product-left-2": {
                "type": "position",
                "geometry": {
                  "x": 355,
                  "y": 658.8,
                  "width": 67.5,
                  "height": 32.5
                },
                "visible": true
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 583.8,
                  "y": 722.5,
                  "width": 73.8,
                  "height": 35
                },
                "visible": true
              }
            },
            "coat-style:mandarin": {
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 383,
                  "y": 598,
                  "width": 55,
                  "height": 35
                }
              },
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 572,
                  "y": 588,
                  "width": 56,
                  "height": 39
                }
              },
              "pocket-front-left-2": {
                "type": "position",
                "geometry": {
                  "x": 394,
                  "y": 536,
                  "width": 55,
                  "height": 33
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 348.8,
                  "y": 731.3,
                  "width": 68.8,
                  "height": 43.8
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 585,
                  "y": 718.8,
                  "width": 70,
                  "height": 48.8
                }
              },
              "pocket-product-left-2": {
                "type": "position",
                "geometry": {
                  "x": 362.5,
                  "y": 653.8,
                  "width": 68.8,
                  "height": 41.3
                }
              }
            },
            "lapel-notch:single-breasted-notch-slim": {
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 383,
                  "y": 611,
                  "width": 51,
                  "height": 29
                },
                "visible": true
              },
              "pocket-front-left-2": {
                "type": "position",
                "geometry": {
                  "x": 389,
                  "y": 534,
                  "width": 54,
                  "height": 26
                },
                "visible": true
              },
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 570,
                  "y": 602,
                  "width": 59,
                  "height": 28
                },
                "visible": true
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 348.8,
                  "y": 747.5,
                  "width": 63.8,
                  "height": 36.3
                },
                "visible": true
              },
              "pocket-product-left-2": {
                "type": "position",
                "geometry": {
                  "x": 356.3,
                  "y": 651.3,
                  "width": 67.5,
                  "height": 32.5
                },
                "visible": true
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 582.5,
                  "y": 736.3,
                  "width": 73.8,
                  "height": 35
                },
                "visible": true
              }
            },
            "lapel-notch:single-breasted-notch-wide": {
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 385,
                  "y": 604,
                  "width": 53,
                  "height": 29
                },
                "visible": true
              },
              "pocket-front-left-2": {
                "type": "position",
                "geometry": {
                  "x": 399,
                  "y": 535,
                  "width": 52,
                  "height": 25
                },
                "visible": true
              },
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 567,
                  "y": 597,
                  "width": 59,
                  "height": 28
                },
                "visible": true
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 351.3,
                  "y": 738.8,
                  "width": 66.3,
                  "height": 36.3
                },
                "visible": true
              },
              "pocket-product-left-2": {
                "type": "position",
                "geometry": {
                  "x": 368.8,
                  "y": 652.5,
                  "width": 65,
                  "height": 31.3
                },
                "visible": true
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 578.8,
                  "y": 730,
                  "width": 73.8,
                  "height": 35
                },
                "visible": true
              }
            },
            "lapel-notch:single-breasted-shawl-standard": {
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 378,
                  "y": 598,
                  "width": 51,
                  "height": 29
                },
                "visible": true
              },
              "pocket-front-left-2": {
                "type": "position",
                "geometry": {
                  "x": 389,
                  "y": 541,
                  "width": 54,
                  "height": 26
                },
                "visible": true
              },
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 563,
                  "y": 597,
                  "width": 59,
                  "height": 28
                },
                "visible": true
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 342.5,
                  "y": 731.3,
                  "width": 63.8,
                  "height": 36.3
                },
                "visible": true
              },
              "pocket-product-left-2": {
                "type": "position",
                "geometry": {
                  "x": 356.3,
                  "y": 660,
                  "width": 67.5,
                  "height": 32.5
                },
                "visible": true
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 573.8,
                  "y": 730,
                  "width": 73.8,
                  "height": 35
                },
                "visible": true
              }
            },
            "lapel-notch:single-breasted-shawl-wide": {
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 375,
                  "y": 597,
                  "width": 51,
                  "height": 29
                },
                "visible": true
              },
              "pocket-front-left-2": {
                "type": "position",
                "geometry": {
                  "x": 392,
                  "y": 531,
                  "width": 49,
                  "height": 24
                },
                "visible": true
              },
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 566,
                  "y": 594,
                  "width": 59,
                  "height": 28
                },
                "visible": true
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 338.8,
                  "y": 730,
                  "width": 63.8,
                  "height": 36.3
                },
                "visible": true
              },
              "pocket-product-left-2": {
                "type": "position",
                "geometry": {
                  "x": 360,
                  "y": 647.5,
                  "width": 61.3,
                  "height": 30
                },
                "visible": true
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 577.5,
                  "y": 726.3,
                  "width": 73.8,
                  "height": 35
                },
                "visible": true
              }
            },
            "lapel-shawl:double-breasted-notch-standard": {
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 574,
                  "y": 611,
                  "width": 58,
                  "height": 27
                }
              },
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 374,
                  "y": 621,
                  "width": 53,
                  "height": 25
                }
              },
              "pocket-front-left-2": {
                "type": "position",
                "geometry": {
                  "x": 383,
                  "y": 561,
                  "width": 49,
                  "height": 23
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 587.5,
                  "y": 747.5,
                  "width": 72.5,
                  "height": 33.8
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 337.5,
                  "y": 760,
                  "width": 66.3,
                  "height": 31.3
                }
              },
              "pocket-product-left-2": {
                "type": "position",
                "geometry": {
                  "x": 348.8,
                  "y": 685,
                  "width": 61.3,
                  "height": 28.8
                }
              }
            },
            "lapel-shawl:double-breasted-notch-wide": {
              "pocket-front-left-1": {
                "type": "position",
                "geometry": {
                  "x": 372,
                  "y": 628,
                  "width": 56,
                  "height": 28
                }
              },
              "pocket-front-right-1": {
                "type": "position",
                "geometry": {
                  "x": 580,
                  "y": 617,
                  "width": 54,
                  "height": 32
                }
              },
              "pocket-front-left-2": {
                "type": "position",
                "geometry": {
                  "x": 388,
                  "y": 554,
                  "width": 53,
                  "height": 26
                }
              },
              "pocket-product-left-1": {
                "type": "position",
                "geometry": {
                  "x": 335,
                  "y": 768.8,
                  "width": 70,
                  "height": 35
                }
              },
              "pocket-product-right-1": {
                "type": "position",
                "geometry": {
                  "x": 595,
                  "y": 755,
                  "width": 67.5,
                  "height": 40
                }
              },
              "pocket-product-left-2": {
                "type": "position",
                "geometry": {
                  "x": 355,
                  "y": 676.3,
                  "width": 66.3,
                  "height": 32.5
                }
              }
            }
          },
          "lockedNodeIds": [
            "coat-front"
          ]
        }
      ]
    }
  ],
  "rules": [],
  "notchLapelLayoutsMigration": "notch-1-to-remaining-v1",
  "mandarinProductPocketGeometryMigration": "front-to-product-v2"
}
}



export const PRESETS = {
suit: { label: "Suit", build: (id) => alignProductViewToFront(suitTemplate(id)) },
  shirt: { label: "Shirt layout (Model)", build: (id, fabric) => ensureShirtPantsOverlay(shirtTemplate(id, fabric)) },
  frontViewShirt: { label: "Real Front View Shirt (Images)", build: (id, fabric) => ensureRealFrontShirtPocketBodyEditable(ensureShirtPantsOverlay(realFrontShirtTemplate(id, fabric))) },
  trousers: { label: "Trousers layout", build: trouserTemplate },
  blank: { label: "Blank (add nodes yourself)", build: blankTemplate },
  jacketImageTest: { label: "Jacket overlay test", build: jacketImageTestTemplate },
};

const DEMO = [
  { id: "custom-suit", name: "Custom Tailored Suit", category: "Suits", basePrice: 15000, preset: "suit", fabric: "", description: "Premium tailored suit with multiple lapel styles.", hasFlatView: true },
  { id: "custom-trousers", name: "Customized Trousers", category: "Trousers", basePrice: 8000, preset: "trousers", fabric: "charcoal", description: "Custom trousers with front and back paint views.", hasFlatView: false },
  { id: "real-front-shirt", name: "Real Front Shirt", category: "Shirts", basePrice: 4500, preset: "frontViewShirt", fabric: "white-poplin", description: "Real front view with multiple collars and pockets.", hasFlatView: false },
  { id: "classic-formal-shirt", name: "Classic Formal Shirt", category: "Shirts", basePrice: 4200, preset: "shirt", fabric: "sky-twill", description: "A timeless formal shirt in fine two-ply cotton.", hasFlatView: false },
  { id: "jacket-overlay-test", name: "Jacket Overlay Test", category: "Jackets", basePrice: 0, preset: "jacketImageTest", description: "Fixed model with aligned transparent jacket overlay.", hasFlatView: false },
];

export function buildSeed() {
  const now = new Date().toISOString();
  const products = [], drafts = {}, versions = {};
  for (const d of DEMO) {
    const template = PRESETS[d.preset].build(d.id, d.fabric);
    const versionId = `ver_${d.id}_1`;
    products.push({ id: d.id, name: d.name, description: d.description, category: d.category, basePrice: d.basePrice, status: "published", publishedVersionId: versionId, hasFlatView: !!d.hasFlatView, createdAt: now, updatedAt: now });
    drafts[d.id] = template;
    versions[versionId] = { id: versionId, productId: d.id, number: 1, publishedAt: now, template: JSON.parse(JSON.stringify(template)) };
  }
  return { products, drafts, versions };
}

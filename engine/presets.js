/**
 * OFLIM Film Presets Catalog
 *
 * 19 emulsions. Each preset's `process` block is a 1:1 copy of the matching entry in
 * AgBr 1.10.4 (Contents/Resources/ProcessDefinitions.json), in the same order:
 *   baseControls  contrast / highlights / shadows / texture, -100…100
 *   toneCurve     5 [input, output] points, 0…255 (Core Image CIToneCurve layout)
 *   colorMix      per-hue B&W luminance mix, -100…100 (red … magenta)
 *   physicalFilm  highlight halation + gelatin diffusion (threshold / blur / intensity 0…100)
 *   filmSizes     grain definition per format (135, 120, 4x5)
 * Display metadata (brand, name, year, ISO, copy) is OFLIM's own.
 */

const FILM_PRESETS = [
  {
    id: "agfa-apx-400",
    code: "AX4",
    name: "APX 4OO",
    brand: "Agfa",
    year: "1991",
    iso: 400,
    tagline: "European Graphic Tonal Separation",
    description: "Distinct European acutance, bold mid-gray tonal separation, and crisp edge definition.",
    process: {
      baseControls: {
        contrast: 20,
        highlights: -6,
        shadows: 100,
        texture: -43
      },
      toneCurve: [
        [0, 19],
        [29, 28],
        [78, 66],
        [210, 221],
        [250, 235]
      ],
      colorMix: {
        aqua: 0,
        blue: 0,
        green: 0,
        magenta: 0,
        orange: 0,
        purple: 0,
        red: 0,
        yellow: 0
      },
      physicalFilm: {
        gelatinBlur: 23,
        gelatinIntensity: 42,
        gelatinThreshold: 22,
        highlightBlendMode: "Lighten",
        highlightBlur: 49,
        highlightIntensity: 14,
        highlightThreshold: 37
      },
      filmSizes: {
        "120": {
          grainDef: {
            blurRadius: 1,
            grainFilter: "boxBlur",
            grainFilterSize: 2,
            highlightIntensity: 0.07,
            highlightResponse: 0.17,
            midIntensity: 0.07,
            midResponse: 1,
            scaling: 1.49,
            shadowIntensity: 0.07,
            shadowResponse: 0.17
          }
        },
        "135": {
          grainDef: {
            blurRadius: 1,
            grainFilter: "boxBlur",
            grainFilterSize: 2,
            highlightIntensity: 0.07,
            highlightResponse: 0.17,
            midIntensity: 0.07,
            midResponse: 1,
            scaling: 1.84,
            shadowIntensity: 0.07,
            shadowResponse: 0.17
          }
        },
        "4x5": {
          grainDef: {
            blurRadius: 1,
            grainFilter: "boxBlur",
            grainFilterSize: 2,
            highlightIntensity: 0.07,
            highlightResponse: 0.17,
            midIntensity: 0.07,
            midResponse: 1,
            scaling: 1,
            shadowIntensity: 0.07,
            shadowResponse: 0.17
          }
        }
      }
    }
  },
  {
    id: "fujifilm-neopan-400",
    code: "FN4",
    name: "NEOPAN 4OO",
    brand: "Fujifilm",
    year: "1988",
    iso: 400,
    tagline: "Japanese Fine-Grain Panchromatic",
    description: "Crisp microcontrast, delicate smooth highlight roll-off, and refined gray graduation.",
    process: {
      baseControls: {
        contrast: 16,
        highlights: 37,
        shadows: 67,
        texture: 0
      },
      toneCurve: [
        [0, 17],
        [44, 27],
        [158, 163],
        [224, 230],
        [255, 237]
      ],
      colorMix: {
        aqua: 0,
        blue: 0,
        green: 0,
        magenta: 0,
        orange: 0,
        purple: 0,
        red: 0,
        yellow: 0
      },
      physicalFilm: {
        gelatinBlur: 56,
        gelatinIntensity: 53,
        gelatinThreshold: 8,
        highlightBlendMode: "Soft Light",
        highlightBlur: 26,
        highlightIntensity: 87,
        highlightThreshold: 21
      },
      filmSizes: {
        "120": {
          grainDef: {
            blurRadius: 1,
            grainFilter: "boxBlur",
            grainFilterSize: 2,
            highlightIntensity: 0,
            highlightResponse: 0,
            midIntensity: 0.08,
            midResponse: 1,
            scaling: 1.41,
            shadowIntensity: 0.05,
            shadowResponse: 0.17
          },
          textureOverride: -11
        },
        "135": {
          grainDef: {
            blurRadius: 1,
            grainFilter: "boxBlur",
            grainFilterSize: 2,
            highlightIntensity: 0,
            highlightResponse: 0,
            midIntensity: 0.08,
            midResponse: 1,
            scaling: 2,
            shadowIntensity: 0.05,
            shadowResponse: 0.17
          },
          textureOverride: -26
        },
        "4x5": {
          grainDef: {
            blurRadius: 1,
            grainFilter: "boxBlur",
            grainFilterSize: 2,
            highlightIntensity: 0,
            highlightResponse: 0,
            midIntensity: 0.08,
            midResponse: 1,
            scaling: 1,
            shadowIntensity: 0.05,
            shadowResponse: 0.17
          },
          textureOverride: 2
        }
      }
    }
  },
  {
    id: "fujifilm-fp-3000b",
    code: "FP3",
    name: "FP-3OOOB",
    brand: "Fujifilm",
    year: "EXPIRED",
    iso: 3000,
    tagline: "Instant Pack-Film Legend",
    description: "Ultra-high speed peel-apart instant film. Stark contrast, deep charcoal blacks, and remarkable sharpness.",
    process: {
      baseControls: {
        contrast: -100,
        highlights: 100,
        shadows: 16,
        texture: -100
      },
      toneCurve: [
        [0, 127],
        [35, 110],
        [131, 147],
        [186, 169],
        [255, 185]
      ],
      colorMix: {
        aqua: 0,
        blue: 0,
        green: 0,
        magenta: 0,
        orange: 0,
        purple: 0,
        red: 0,
        yellow: 0
      },
      physicalFilm: {
        gelatinBlur: 62,
        gelatinIntensity: 54,
        gelatinThreshold: 38,
        highlightBlendMode: "Lighten",
        highlightBlur: 99,
        highlightIntensity: 57,
        highlightThreshold: 46
      },
      filmSizes: {
        "120": {
          grainDef: {
            blurRadius: 2,
            grainFilter: "boxBlur",
            grainFilterSize: 3,
            highlightIntensity: 0.05,
            highlightResponse: 0.41,
            midIntensity: 0.06,
            midResponse: 1,
            scaling: 2,
            shadowIntensity: 0.03,
            shadowResponse: 0.38
          }
        },
        "135": {
          grainDef: {
            blurRadius: 2,
            grainFilter: "boxBlur",
            grainFilterSize: 3,
            highlightIntensity: 0.05,
            highlightResponse: 0.41,
            midIntensity: 0.06,
            midResponse: 1,
            scaling: 3,
            shadowIntensity: 0.03,
            shadowResponse: 0.38
          }
        },
        "4x5": {
          grainDef: {
            blurRadius: 2,
            grainFilter: "boxBlur",
            grainFilterSize: 3,
            highlightIntensity: 0.05,
            highlightResponse: 0.41,
            midIntensity: 0.06,
            midResponse: 1,
            scaling: 1.5,
            shadowIntensity: 0.03,
            shadowResponse: 0.38
          }
        }
      }
    }
  },
  {
    id: "ilford-hp5",
    code: "IH5",
    name: "HP5",
    brand: "Ilford",
    year: "1976",
    iso: 400,
    tagline: "British Fine-Art Workhorse",
    description: "Wide exposure latitude, gentle shadow gradients, and forgiving highlight transitions.",
    process: {
      baseControls: {
        contrast: 41,
        highlights: 79,
        shadows: 100,
        texture: 0
      },
      toneCurve: [
        [0, 21],
        [62, 48],
        [138, 102],
        [229, 227],
        [255, 237]
      ],
      colorMix: {
        aqua: 0,
        blue: 0,
        green: 0,
        magenta: 0,
        orange: 0,
        purple: 0,
        red: 0,
        yellow: 0
      },
      physicalFilm: {
        gelatinBlur: 95,
        gelatinIntensity: 39,
        gelatinThreshold: 32,
        highlightBlendMode: "Soft Light",
        highlightBlur: 66,
        highlightIntensity: 81,
        highlightThreshold: 56
      },
      filmSizes: {
        "120": {
          grainDef: {
            blurRadius: 1,
            grainFilter: "boxBlur",
            grainFilterSize: 2,
            highlightIntensity: 0.12,
            highlightResponse: 0.62,
            midIntensity: 0.06,
            midResponse: 0.75,
            scaling: 1.46,
            shadowIntensity: 0.07,
            shadowResponse: 0.17
          },
          textureOverride: -34
        },
        "135": {
          grainDef: {
            blurRadius: 1,
            grainFilter: "boxBlur",
            grainFilterSize: 2,
            highlightIntensity: 0.12,
            highlightResponse: 0.62,
            midIntensity: 0.06,
            midResponse: 0.75,
            scaling: 2,
            shadowIntensity: 0.07,
            shadowResponse: 0.17
          },
          textureOverride: -51
        },
        "4x5": {
          grainDef: {
            blurRadius: 1,
            grainFilter: "boxBlur",
            grainFilterSize: 2,
            highlightIntensity: 0.12,
            highlightResponse: 0.62,
            midIntensity: 0.06,
            midResponse: 0.75,
            scaling: 1,
            shadowIntensity: 0.07,
            shadowResponse: 0.17
          },
          textureOverride: -20
        }
      }
    }
  },
  {
    id: "kodak-400tx",
    code: "KTX",
    name: "4OO TX",
    brand: "Kodak",
    year: "2OO3 EXPIRED",
    iso: 400,
    tagline: "Legendary Street & Photojournalism Standard",
    description: "High microcontrast, deep rich blacks, and classic crystalline grain structure. The benchmark of 20th century B&W photography.",
    process: {
      baseControls: {
        contrast: 5,
        highlights: 7,
        shadows: 80,
        texture: -42
      },
      toneCurve: [
        [0, 12],
        [21, 18],
        [121, 127],
        [222, 225],
        [255, 241]
      ],
      colorMix: {
        aqua: 0,
        blue: 0,
        green: 0,
        magenta: 0,
        orange: 0,
        purple: 0,
        red: 0,
        yellow: 0
      },
      physicalFilm: {
        gelatinBlur: 48,
        gelatinIntensity: 9,
        gelatinThreshold: 52,
        highlightBlendMode: "Soft Light",
        highlightBlur: 18,
        highlightIntensity: 7,
        highlightThreshold: 64
      },
      filmSizes: {
        "120": {
          grainDef: {
            blurRadius: 1,
            grainFilter: "boxBlur",
            grainFilterSize: 2,
            highlightIntensity: 0.07,
            highlightResponse: 0.2,
            midIntensity: 0.11,
            midResponse: 0.52,
            scaling: 1.53,
            shadowIntensity: 0.02,
            shadowResponse: 0.43
          },
          textureOverride: -73
        },
        "135": {
          grainDef: {
            blurRadius: 1,
            grainFilter: "boxBlur",
            grainFilterSize: 2,
            highlightIntensity: 0.07,
            highlightResponse: 0.2,
            midIntensity: 0.12,
            midResponse: 0.52,
            scaling: 1.85,
            shadowIntensity: 0.02,
            shadowResponse: 0.43
          },
          textureOverride: -76
        },
        "4x5": {
          grainDef: {
            blurRadius: 1,
            grainFilter: "boxBlur",
            grainFilterSize: 2,
            highlightIntensity: 0.06,
            highlightResponse: 0.2,
            midIntensity: 0.11,
            midResponse: 0.52,
            scaling: 1,
            shadowIntensity: 0.02,
            shadowResponse: 0.43
          },
          textureOverride: -55
        }
      }
    }
  },
  {
    id: "lomo-lady-grey",
    code: "LLG",
    name: "Lady Grey",
    brand: "Lomo",
    year: "2O12",
    iso: 400,
    tagline: "Moody Cinematic Medium Grain",
    description: "Rich deep shadows, glowing highlight diffusion, and an evocative street-cinema feel.",
    process: {
      baseControls: {
        contrast: -38,
        highlights: 51,
        shadows: 49,
        texture: -92
      },
      toneCurve: [
        [0, 33],
        [22, 36],
        [130, 125],
        [219, 218],
        [255, 233]
      ],
      colorMix: {
        aqua: 0,
        blue: 0,
        green: 0,
        magenta: 0,
        orange: 0,
        purple: 0,
        red: 0,
        yellow: 0
      },
      physicalFilm: {
        gelatinBlur: 74,
        gelatinIntensity: 24,
        gelatinThreshold: 14,
        highlightBlendMode: "Lighten",
        highlightBlur: 94,
        highlightIntensity: 25,
        highlightThreshold: 12
      },
      filmSizes: {
        "120": {
          grainDef: {
            blurRadius: 1,
            grainFilter: "boxBlur",
            grainFilterSize: 2,
            highlightIntensity: 0,
            highlightResponse: 0,
            midIntensity: 0.11,
            midResponse: 0.74,
            scaling: 1.6,
            shadowIntensity: 0.05,
            shadowResponse: 0.15
          }
        },
        "135": {
          grainDef: {
            blurRadius: 1,
            grainFilter: "boxBlur",
            grainFilterSize: 2,
            highlightIntensity: 0,
            highlightResponse: 0,
            midIntensity: 0.11,
            midResponse: 0.74,
            scaling: 2,
            shadowIntensity: 0.05,
            shadowResponse: 0.15
          }
        },
        "4x5": {
          grainDef: {
            blurRadius: 1,
            grainFilter: "boxBlur",
            grainFilterSize: 2,
            highlightIntensity: 0,
            highlightResponse: 0,
            midIntensity: 0.11,
            midResponse: 0.74,
            scaling: 1,
            shadowIntensity: 0.05,
            shadowResponse: 0.15
          }
        }
      }
    }
  },
  {
    id: "lucky-shd-100",
    code: "LS1",
    name: "SHD 1OO",
    brand: "Lucky",
    year: "2OO8",
    iso: 100,
    tagline: "Classic Baoding Silver Halide",
    description: "High acutance, characteristic Chinese domestic emulsion, bright highlights with distinct micro-grain.",
    process: {
      baseControls: {
        contrast: -11,
        highlights: 53,
        shadows: 98,
        texture: -77
      },
      toneCurve: [
        [0, 20],
        [50, 40],
        [90, 66],
        [190, 197],
        [255, 241]
      ],
      colorMix: {
        aqua: 0,
        blue: 0,
        green: 0,
        magenta: 0,
        orange: 0,
        purple: 0,
        red: 0,
        yellow: 0
      },
      physicalFilm: {
        gelatinBlur: 83,
        gelatinIntensity: 45,
        gelatinThreshold: 21,
        highlightBlendMode: "Lighten",
        highlightBlur: 97,
        highlightIntensity: 24,
        highlightThreshold: 31
      },
      filmSizes: {
        "120": {
          grainDef: {
            blurRadius: 1,
            grainFilter: "boxBlur",
            grainFilterSize: 3,
            highlightIntensity: 0.03,
            highlightResponse: 0.14,
            midIntensity: 0.14,
            midResponse: 0.9,
            scaling: 1.37,
            shadowIntensity: 0.04,
            shadowResponse: 0.43
          }
        },
        "135": {
          grainDef: {
            blurRadius: 1,
            grainFilter: "boxBlur",
            grainFilterSize: 3,
            highlightIntensity: 0.03,
            highlightResponse: 0.14,
            midIntensity: 0.14,
            midResponse: 0.9,
            scaling: 2.02,
            shadowIntensity: 0.04,
            shadowResponse: 0.43
          }
        },
        "4x5": {
          grainDef: {
            blurRadius: 1,
            grainFilter: "boxBlur",
            grainFilterSize: 3,
            highlightIntensity: 0.03,
            highlightResponse: 0.14,
            midIntensity: 0.14,
            midResponse: 0.9,
            scaling: 1,
            shadowIntensity: 0.04,
            shadowResponse: 0.43
          }
        }
      }
    }
  },
  {
    id: "orwo-np15",
    code: "O15",
    name: "NP15",
    brand: "ORWO",
    year: "EXPIRED",
    iso: 25,
    tagline: "East German Micro-Contrast Master",
    description: "Original Wolfen factory ultra-slow emulsion. Incredible resolving power, velvety blacks, and minimal grain.",
    process: {
      baseControls: {
        contrast: 82,
        highlights: 60,
        shadows: 66,
        texture: 0
      },
      toneCurve: [
        [0, 52],
        [76, 86],
        [126, 120],
        [200, 169],
        [255, 181]
      ],
      colorMix: {
        aqua: 0,
        blue: 0,
        green: 0,
        magenta: 0,
        orange: 0,
        purple: 0,
        red: 0,
        yellow: 0
      },
      physicalFilm: {
        gelatinBlur: 52,
        gelatinIntensity: 34,
        gelatinThreshold: 53,
        highlightBlendMode: "Soft Light",
        highlightBlur: 25,
        highlightIntensity: 26,
        highlightThreshold: 26
      },
      filmSizes: {
        "120": {
          grainDef: {
            blurRadius: 1,
            grainFilter: "boxBlur",
            grainFilterSize: 2,
            highlightIntensity: 0,
            highlightResponse: 0.17,
            midIntensity: 0.04,
            midResponse: 0.73,
            scaling: 1.86,
            shadowIntensity: 0.11,
            shadowResponse: 0.17
          },
          textureOverride: -68
        },
        "135": {
          grainDef: {
            blurRadius: 1,
            grainFilter: "boxBlur",
            grainFilterSize: 2,
            highlightIntensity: 0,
            highlightResponse: 0.17,
            midIntensity: 0.04,
            midResponse: 0.73,
            scaling: 2.74,
            shadowIntensity: 0.11,
            shadowResponse: 0.17
          },
          textureOverride: -85
        },
        "4x5": {
          grainDef: {
            blurRadius: 1,
            grainFilter: "boxBlur",
            grainFilterSize: 2,
            highlightIntensity: 0,
            highlightResponse: 0.17,
            midIntensity: 0.04,
            midResponse: 0.73,
            scaling: 1.33,
            shadowIntensity: 0.11,
            shadowResponse: 0.17
          },
          textureOverride: -41
        }
      }
    }
  },
  {
    id: "paterson-acupan-800",
    code: "PA8",
    name: "Acupan 8OO",
    brand: "Paterson",
    year: "1998 EXPIRED",
    iso: 800,
    tagline: "Atmospheric Expressive Grain",
    description: "Specialist British high-speed emulsion. Tight microcontrast, gritty cinematic grain, and moody tones.",
    process: {
      baseControls: {
        contrast: 100,
        highlights: 69,
        shadows: 25,
        texture: 0
      },
      toneCurve: [
        [0, 43],
        [48, 73],
        [122, 124],
        [183, 180],
        [255, 210]
      ],
      colorMix: {
        aqua: 0,
        blue: 0,
        green: 0,
        magenta: 0,
        orange: 0,
        purple: 0,
        red: 0,
        yellow: 0
      },
      physicalFilm: {
        gelatinBlur: 35,
        gelatinIntensity: 31,
        gelatinThreshold: 31,
        highlightBlendMode: "Addition",
        highlightBlur: 21,
        highlightIntensity: 5,
        highlightThreshold: 41
      },
      filmSizes: {
        "120": {
          grainDef: {
            blurRadius: 1,
            grainFilter: "boxBlur",
            grainFilterSize: 2,
            highlightIntensity: 0.02,
            highlightResponse: 0.16,
            midIntensity: 0.09,
            midResponse: 1,
            scaling: 1.39,
            shadowIntensity: 0.07,
            shadowResponse: 0.17
          },
          textureOverride: -87
        },
        "135": {
          grainDef: {
            blurRadius: 1,
            grainFilter: "boxBlur",
            grainFilterSize: 2,
            highlightIntensity: 0.02,
            highlightResponse: 0.16,
            midIntensity: 0.09,
            midResponse: 1,
            scaling: 2,
            shadowIntensity: 0.07,
            shadowResponse: 0.17
          },
          textureOverride: -100
        },
        "4x5": {
          grainDef: {
            blurRadius: 1,
            grainFilter: "boxBlur",
            grainFilterSize: 2,
            highlightIntensity: 0.02,
            highlightResponse: 0.16,
            midIntensity: 0.09,
            midResponse: 1,
            scaling: 1,
            shadowIntensity: 0.07,
            shadowResponse: 0.17
          },
          textureOverride: -69
        }
      }
    }
  },
  {
    id: "shanghai-gp3-100",
    code: "SG3",
    name: "GP3 1OO",
    brand: "Shanghai",
    year: "1958",
    iso: 100,
    tagline: "Traditional Slow-Speed Panchromatic",
    description: "Silky smooth tonal transitions, rich silver depth, and fine, tight crystalline grain.",
    process: {
      baseControls: {
        contrast: 74,
        highlights: 87,
        shadows: 100,
        texture: 0
      },
      toneCurve: [
        [0, 17],
        [61, 27],
        [129, 97],
        [206, 208],
        [255, 228]
      ],
      colorMix: {
        aqua: 0,
        blue: 0,
        green: 0,
        magenta: 0,
        orange: 0,
        purple: 0,
        red: 0,
        yellow: 0
      },
      physicalFilm: {
        gelatinBlur: 38,
        gelatinIntensity: 10,
        gelatinThreshold: 17,
        highlightBlendMode: "Lighten",
        highlightBlur: 100,
        highlightIntensity: 27,
        highlightThreshold: 31
      },
      filmSizes: {
        "120": {
          grainDef: {
            blurRadius: 1,
            grainFilter: "boxBlur",
            grainFilterSize: 2,
            highlightIntensity: 0.07,
            highlightResponse: 0.17,
            midIntensity: 0.13,
            midResponse: 0.88,
            scaling: 1.62,
            shadowIntensity: 0.04,
            shadowResponse: 0.17
          },
          textureOverride: -52
        },
        "135": {
          grainDef: {
            blurRadius: 1,
            grainFilter: "boxBlur",
            grainFilterSize: 2,
            highlightIntensity: 0.07,
            highlightResponse: 0.17,
            midIntensity: 0.13,
            midResponse: 0.88,
            scaling: 2.38,
            shadowIntensity: 0.04,
            shadowResponse: 0.17
          },
          textureOverride: -65
        },
        "4x5": {
          grainDef: {
            blurRadius: 1,
            grainFilter: "boxBlur",
            grainFilterSize: 2,
            highlightIntensity: 0.07,
            highlightResponse: 0.17,
            midIntensity: 0.13,
            midResponse: 0.88,
            scaling: 1.15,
            shadowIntensity: 0.04,
            shadowResponse: 0.17
          },
          textureOverride: -24
        }
      }
    }
  },
  {
    id: "tura-400",
    code: "TP4",
    name: "Tura 4OO",
    brand: "Tura",
    year: "1998 EXPIRED",
    iso: 400,
    tagline: "German Independent Vintage Stock",
    description: "Bold mid-gray emphasis, sharp acutance, and distinctive organic grain patterns.",
    process: {
      baseControls: {
        contrast: 56,
        highlights: 38,
        shadows: 77,
        texture: 0
      },
      toneCurve: [
        [0, 16],
        [20, 23],
        [144, 153],
        [233, 226],
        [255, 228]
      ],
      colorMix: {
        aqua: 0,
        blue: 0,
        green: 0,
        magenta: 0,
        orange: 0,
        purple: 0,
        red: 0,
        yellow: 0
      },
      physicalFilm: {
        gelatinBlur: 36,
        gelatinIntensity: 19,
        gelatinThreshold: 25,
        highlightBlendMode: "Lighten",
        highlightBlur: 57,
        highlightIntensity: 18,
        highlightThreshold: 33
      },
      filmSizes: {
        "120": {
          grainDef: {
            blurRadius: 1,
            grainFilter: "boxBlur",
            grainFilterSize: 2,
            highlightIntensity: 0.13,
            highlightResponse: 0.56,
            midIntensity: 0.09,
            midResponse: 0.81,
            scaling: 1.45,
            shadowIntensity: 0.07,
            shadowResponse: 0.17
          },
          textureOverride: -52
        },
        "135": {
          grainDef: {
            blurRadius: 1,
            grainFilter: "boxBlur",
            grainFilterSize: 2,
            highlightIntensity: 0.13,
            highlightResponse: 0.56,
            midIntensity: 0.09,
            midResponse: 0.81,
            scaling: 2,
            shadowIntensity: 0.07,
            shadowResponse: 0.17
          },
          textureOverride: -74
        },
        "4x5": {
          grainDef: {
            blurRadius: 1,
            grainFilter: "boxBlur",
            grainFilterSize: 2,
            highlightIntensity: 0.13,
            highlightResponse: 0.56,
            midIntensity: 0.09,
            midResponse: 0.81,
            scaling: 1,
            shadowIntensity: 0.07,
            shadowResponse: 0.17
          },
          textureOverride: -24
        }
      }
    }
  },
  {
    id: "aiko-lightpan-ss-100",
    code: "AL1",
    name: "Lightpan SS 1OO",
    brand: "Aiko",
    year: "199O EXPIRED",
    iso: 100,
    tagline: "Vintage Asian Commercial Stock",
    description: "Gentle contrast with creamy highlight rendition and delicate silver steps.",
    process: {
      baseControls: {
        contrast: 78,
        highlights: 3,
        shadows: 52,
        texture: 0
      },
      toneCurve: [
        [3, 15],
        [72, 61],
        [132, 104],
        [194, 147],
        [250, 186]
      ],
      colorMix: {
        aqua: -39,
        blue: 24,
        green: -35,
        magenta: -41,
        orange: -22,
        purple: 24,
        red: 0,
        yellow: -47
      },
      physicalFilm: {
        gelatinBlur: 77,
        gelatinIntensity: 14,
        gelatinThreshold: 18,
        highlightBlendMode: "Soft Light",
        highlightBlur: 53,
        highlightIntensity: 11,
        highlightThreshold: 36
      },
      filmSizes: {
        "120": {
          grainDef: {
            blurRadius: 1,
            grainFilter: "boxBlur",
            grainFilterSize: 1,
            highlightIntensity: 0.1,
            highlightResponse: 0.39,
            midIntensity: 0.07,
            midResponse: 0.34,
            scaling: 1.54,
            shadowIntensity: 0.07,
            shadowResponse: 0.17
          },
          textureOverride: -66
        },
        "135": {
          grainDef: {
            blurRadius: 1,
            grainFilter: "boxBlur",
            grainFilterSize: 1,
            highlightIntensity: 0.1,
            highlightResponse: 0.39,
            midIntensity: 0.07,
            midResponse: 0.34,
            scaling: 2,
            shadowIntensity: 0.07,
            shadowResponse: 0.17
          },
          textureOverride: -92
        },
        "4x5": {
          grainDef: {
            blurRadius: 1,
            grainFilter: "boxBlur",
            grainFilterSize: 1,
            highlightIntensity: 0.1,
            highlightResponse: 0.39,
            midIntensity: 0.07,
            midResponse: 0.34,
            scaling: 1.07,
            shadowIntensity: 0.07,
            shadowResponse: 0.17
          },
          textureOverride: -30
        }
      }
    }
  },
  {
    id: "konica-motto-mini-pan-400",
    code: "KP4",
    name: "Motto Mini Pan 4OO",
    brand: "Konica",
    year: "1999 EXPIRED",
    iso: 400,
    tagline: "Street Snapshot Point-and-Shoot",
    description: "Gritty, punchy, high-energy street snapshot aesthetic with stark gray contrast.",
    process: {
      baseControls: {
        contrast: 18,
        highlights: 74,
        shadows: 73,
        texture: -100
      },
      toneCurve: [
        [0, 24],
        [46, 49],
        [114, 82],
        [162, 117],
        [255, 233]
      ],
      colorMix: {
        aqua: -13,
        blue: -39,
        green: -37,
        magenta: 100,
        orange: -23,
        purple: -15,
        red: 44,
        yellow: -5
      },
      physicalFilm: {
        gelatinBlur: 50,
        gelatinIntensity: 46,
        gelatinThreshold: 20,
        highlightBlendMode: "Addition",
        highlightBlur: 55,
        highlightIntensity: 21,
        highlightThreshold: 35
      },
      filmSizes: {
        "120": {
          grainDef: {
            blurRadius: 2,
            grainFilter: "boxBlur",
            grainFilterSize: 2,
            highlightIntensity: 0.07,
            highlightResponse: 0.28,
            midIntensity: 0.18,
            midResponse: 1,
            scaling: 1.31,
            shadowIntensity: 0.04,
            shadowResponse: 0.36
          }
        },
        "135": {
          grainDef: {
            blurRadius: 2,
            grainFilter: "boxBlur",
            grainFilterSize: 2,
            highlightIntensity: 0.07,
            highlightResponse: 0.28,
            midIntensity: 0.18,
            midResponse: 1,
            scaling: 1.95,
            shadowIntensity: 0.04,
            shadowResponse: 0.36
          }
        },
        "4x5": {
          grainDef: {
            blurRadius: 2,
            grainFilter: "boxBlur",
            grainFilterSize: 2,
            highlightIntensity: 0.07,
            highlightResponse: 0.28,
            midIntensity: 0.18,
            midResponse: 1,
            scaling: 1,
            shadowIntensity: 0.04,
            shadowResponse: 0.36
          }
        }
      }
    }
  },
  {
    id: "fujifilm-super-presto-1600",
    code: "FSP",
    name: "Super Presto 16OO",
    brand: "Fujifilm",
    year: "2O1O EXPIRED",
    iso: 1600,
    tagline: "Extreme Night Concert Emulsion",
    description: "Heavily pushed grain clumping, compressed shadows, and high luminous energy for night imagery.",
    process: {
      baseControls: {
        contrast: 69,
        highlights: 75,
        shadows: 100,
        texture: 0
      },
      toneCurve: [
        [0, 14],
        [62, 40],
        [130, 118],
        [197, 184],
        [255, 212]
      ],
      colorMix: {
        aqua: -100,
        blue: -100,
        green: -82,
        magenta: -92,
        orange: 78,
        purple: 46,
        red: 47,
        yellow: -80
      },
      physicalFilm: {
        gelatinBlur: 80,
        gelatinIntensity: 10,
        gelatinThreshold: 84,
        highlightBlendMode: "Lighten",
        highlightBlur: 99,
        highlightIntensity: 6,
        highlightThreshold: 65
      },
      filmSizes: {
        "120": {
          grainDef: {
            blurRadius: 1,
            grainFilter: "boxBlur",
            grainFilterSize: 2,
            highlightIntensity: 0,
            highlightResponse: 0,
            midIntensity: 0.18,
            midResponse: 0.6,
            scaling: 1.44,
            shadowIntensity: 0.09,
            shadowResponse: 0.1
          },
          textureOverride: -58
        },
        "135": {
          grainDef: {
            blurRadius: 1,
            grainFilter: "boxBlur",
            grainFilterSize: 2,
            highlightIntensity: 0,
            highlightResponse: 0,
            midIntensity: 0.18,
            midResponse: 0.6,
            scaling: 2,
            shadowIntensity: 0.09,
            shadowResponse: 0.1
          },
          textureOverride: -100
        },
        "4x5": {
          grainDef: {
            blurRadius: 1,
            grainFilter: "boxBlur",
            grainFilterSize: 2,
            highlightIntensity: 0,
            highlightResponse: 0,
            midIntensity: 0.18,
            midResponse: 0.6,
            scaling: 1.06,
            shadowIntensity: 0.09,
            shadowResponse: 0.1
          },
          textureOverride: -31
        }
      }
    }
  },
  {
    id: "adox-chs-50-pet",
    code: "AC5",
    name: "CHS 5O PET",
    brand: "Adox",
    year: "2O14 EXPIRED",
    iso: 50,
    tagline: "Orthopanchromatic Master Resolution",
    description: "Single-layer German archival formulation. Unmatched acutance, expansive latitude, microscopic grain.",
    process: {
      baseControls: {
        contrast: 0,
        highlights: 44,
        shadows: 2,
        texture: -80
      },
      toneCurve: [
        [0, 17],
        [37, 74],
        [96, 150],
        [171, 211],
        [254, 236]
      ],
      colorMix: {
        aqua: -58,
        blue: -74,
        green: 77,
        magenta: -56,
        orange: 13,
        purple: -79,
        red: -79,
        yellow: 17
      },
      physicalFilm: {
        gelatinBlur: 60,
        gelatinIntensity: 38,
        gelatinThreshold: 37,
        highlightBlendMode: "Lighten",
        highlightBlur: 68,
        highlightIntensity: 13,
        highlightThreshold: 49
      },
      filmSizes: {
        "120": {
          grainDef: {
            blurRadius: 1,
            grainFilter: "boxBlur",
            grainFilterSize: 2,
            highlightIntensity: 0.07,
            highlightResponse: 0.17,
            midIntensity: 0.11,
            midResponse: 0.77,
            scaling: 1.37,
            shadowIntensity: 0.07,
            shadowResponse: 0.3
          }
        },
        "135": {
          grainDef: {
            blurRadius: 1,
            grainFilter: "boxBlur",
            grainFilterSize: 2,
            highlightIntensity: 0.07,
            highlightResponse: 0.17,
            midIntensity: 0.11,
            midResponse: 0.77,
            scaling: 1.8,
            shadowIntensity: 0.07,
            shadowResponse: 0.3
          }
        },
        "4x5": {
          grainDef: {
            blurRadius: 1,
            grainFilter: "boxBlur",
            grainFilterSize: 2,
            highlightIntensity: 0.07,
            highlightResponse: 0.17,
            midIntensity: 0.11,
            midResponse: 0.77,
            scaling: 1,
            shadowIntensity: 0.07,
            shadowResponse: 0.3
          }
        }
      }
    }
  },
  {
    id: "friendship-100-pan",
    code: "F1P",
    name: "1OO Pan Film",
    brand: "Friendship",
    year: "1988 EXPIRED",
    iso: 100,
    tagline: "Vintage Domestic Formulation",
    description: "Nostalgic matte tonal character with soft highlight roll-off and warm silver separation.",
    process: {
      baseControls: {
        contrast: -10,
        highlights: 46,
        shadows: 100,
        texture: 0
      },
      toneCurve: [
        [0, 15],
        [42, 27],
        [126, 113],
        [188, 179],
        [255, 231]
      ],
      colorMix: {
        aqua: -28,
        blue: -70,
        green: -100,
        magenta: -97,
        orange: -31,
        purple: -92,
        red: 17,
        yellow: -80
      },
      physicalFilm: {
        gelatinBlur: 53,
        gelatinIntensity: 13,
        gelatinThreshold: 8,
        highlightBlendMode: "Lighten",
        highlightBlur: 32,
        highlightIntensity: 10,
        highlightThreshold: 13
      },
      filmSizes: {
        "120": {
          grainDef: {
            blurRadius: 1,
            grainFilter: "boxBlur",
            grainFilterSize: 2,
            highlightIntensity: 0,
            highlightResponse: 0,
            midIntensity: 0.1,
            midResponse: 1,
            scaling: 1.47,
            shadowIntensity: 0.05,
            shadowResponse: 0.17
          },
          textureOverride: -33
        },
        "135": {
          grainDef: {
            blurRadius: 1,
            grainFilter: "boxBlur",
            grainFilterSize: 2,
            highlightIntensity: 0,
            highlightResponse: 0,
            midIntensity: 0.1,
            midResponse: 1,
            scaling: 2,
            shadowIntensity: 0.05,
            shadowResponse: 0.17
          },
          textureOverride: -100
        },
        "4x5": {
          grainDef: {
            blurRadius: 1,
            grainFilter: "boxBlur",
            grainFilterSize: 2,
            highlightIntensity: 0,
            highlightResponse: 0,
            midIntensity: 0.1,
            midResponse: 1,
            scaling: 1.16,
            shadowIntensity: 0.05,
            shadowResponse: 0.17
          },
          textureOverride: -15
        }
      }
    }
  },
  {
    id: "fujifilm-neopan-ss",
    code: "FNS",
    name: "Neopan SS",
    brand: "Fujifilm",
    year: "1966 EXPIRED",
    iso: 100,
    tagline: "Showa Era Silver Classic",
    description: "Classic vintage formulation with generous silver bromide content and delicate shadow texture.",
    process: {
      baseControls: {
        contrast: 32,
        highlights: 73,
        shadows: 53,
        texture: 0
      },
      toneCurve: [
        [0, 23],
        [64, 43],
        [136, 87],
        [195, 185],
        [255, 241]
      ],
      colorMix: {
        aqua: -100,
        blue: -100,
        green: -100,
        magenta: 100,
        orange: -100,
        purple: 31,
        red: 100,
        yellow: -40
      },
      physicalFilm: {
        gelatinBlur: 52,
        gelatinIntensity: 22,
        gelatinThreshold: 39,
        highlightBlendMode: "Addition",
        highlightBlur: 24,
        highlightIntensity: 5,
        highlightThreshold: 28
      },
      filmSizes: {
        "120": {
          grainDef: {
            blurRadius: 1,
            grainFilter: "boxBlur",
            grainFilterSize: 2,
            highlightIntensity: 0,
            highlightResponse: 0,
            midIntensity: 0.12,
            midResponse: 0.77,
            scaling: 1.51,
            shadowIntensity: 0.05,
            shadowResponse: 0.23
          },
          textureOverride: -40
        },
        "135": {
          grainDef: {
            blurRadius: 1,
            grainFilter: "boxBlur",
            grainFilterSize: 2,
            highlightIntensity: 0,
            highlightResponse: 0,
            midIntensity: 0.12,
            midResponse: 0.77,
            scaling: 2,
            shadowIntensity: 0.05,
            shadowResponse: 0.23
          },
          textureOverride: -58
        },
        "4x5": {
          grainDef: {
            blurRadius: 1,
            grainFilter: "boxBlur",
            grainFilterSize: 2,
            highlightIntensity: 0,
            highlightResponse: 0,
            midIntensity: 0.12,
            midResponse: 0.77,
            scaling: 1.05,
            shadowIntensity: 0.05,
            shadowResponse: 0.23
          },
          textureOverride: -21
        }
      }
    }
  },
  {
    id: "konica-infrared-750",
    code: "K17",
    name: "Infrared 75O",
    brand: "Konica",
    year: "2002 EXPIRED",
    iso: 750,
    tagline: "Near-Infrared Wood Effect & Dark Skies",
    description: "Near-infrared response. Green foliage glows as luminous silver, blue sky renders pure black.",
    process: {
      baseControls: {
        contrast: 20,
        highlights: 100,
        shadows: 100,
        texture: 0
      },
      toneCurve: [
        [0, 39],
        [74, 38],
        [119, 92],
        [168, 208],
        [255, 240]
      ],
      colorMix: {
        aqua: -100,
        blue: -100,
        green: 100,
        magenta: -100,
        orange: 100,
        purple: -100,
        red: 100,
        yellow: 100
      },
      physicalFilm: {
        gelatinBlur: 100,
        gelatinIntensity: 41,
        gelatinThreshold: 62,
        highlightBlendMode: "Lighten",
        highlightBlur: 58,
        highlightIntensity: 87,
        highlightThreshold: 37
      },
      filmSizes: {
        "120": {
          grainDef: {
            blurRadius: 1,
            grainFilter: "boxBlur",
            grainFilterSize: 2,
            highlightIntensity: 0.2,
            highlightResponse: 0.54,
            midIntensity: 0.2,
            midResponse: 0.72,
            scaling: 1.46,
            shadowIntensity: 0.2,
            shadowResponse: 0.35
          },
          textureOverride: -67
        },
        "135": {
          grainDef: {
            blurRadius: 1,
            grainFilter: "boxBlur",
            grainFilterSize: 2,
            highlightIntensity: 0.2,
            highlightResponse: 0.54,
            midIntensity: 0.2,
            midResponse: 0.72,
            scaling: 2,
            shadowIntensity: 0.2,
            shadowResponse: 0.35
          },
          textureOverride: -100
        },
        "4x5": {
          grainDef: {
            blurRadius: 1,
            grainFilter: "boxBlur",
            grainFilterSize: 2,
            highlightIntensity: 0.2,
            highlightResponse: 0.54,
            midIntensity: 0.2,
            midResponse: 0.72,
            scaling: 1.2,
            shadowIntensity: 0.2,
            shadowResponse: 0.35
          },
          textureOverride: -35
        }
      }
    }
  },
  {
    id: "agfapan-1000-pro",
    code: "AP1",
    name: "1OOO Pro",
    brand: "Agfapan",
    year: "1971 EXPIRED",
    iso: 1000,
    tagline: "Industrial High-Energy Silver Clumping",
    description: "High chemical energy, harsh dramatic contrast, and pronounced crystalline grain structure.",
    process: {
      baseControls: {
        contrast: 89,
        highlights: 0,
        shadows: 0,
        texture: -100
      },
      toneCurve: [
        [2, 76],
        [61, 83],
        [139, 91],
        [206, 117],
        [255, 166]
      ],
      colorMix: {
        aqua: -37,
        blue: -100,
        green: -100,
        magenta: -48,
        orange: -68,
        purple: -55,
        red: -100,
        yellow: -30
      },
      physicalFilm: {
        gelatinBlur: 38,
        gelatinIntensity: 8,
        gelatinThreshold: 46,
        highlightBlendMode: "Lighten",
        highlightBlur: 84,
        highlightIntensity: 10,
        highlightThreshold: 80
      },
      filmSizes: {
        "120": {
          grainDef: {
            blurRadius: 1,
            grainFilter: "boxBlur",
            grainFilterSize: 2,
            highlightIntensity: 0.2,
            highlightResponse: 1,
            midIntensity: 0.2,
            midResponse: 0.65,
            scaling: 1.89,
            shadowIntensity: 0.06,
            shadowResponse: 0.3
          }
        },
        "135": {
          grainDef: {
            blurRadius: 1,
            grainFilter: "boxBlur",
            grainFilterSize: 2,
            highlightIntensity: 0.2,
            highlightResponse: 1,
            midIntensity: 0.2,
            midResponse: 0.65,
            scaling: 3,
            shadowIntensity: 0.06,
            shadowResponse: 0.3
          }
        },
        "4x5": {
          grainDef: {
            blurRadius: 1,
            grainFilter: "boxBlur",
            grainFilterSize: 2,
            highlightIntensity: 0.2,
            highlightResponse: 1,
            midIntensity: 0.2,
            midResponse: 0.65,
            scaling: 1,
            shadowIntensity: 0.08,
            shadowResponse: 0.3
          },
          textureOverride: -68
        }
      }
    }
  }
];

// Film formats (AgBr offers 135, 120 and 4x5; grain is defined per preset & format)
const FILM_SIZES = [
  { id: '135', name: '135', label: '35MM SMALL FORMAT', desc: '35mm small format' },
  { id: '120', name: '120', label: '120 MEDIUM FORMAT', desc: '120 medium format' },
  { id: '4x5', name: '4×5', label: '4×5 SHEET FILM', desc: '4×5 large format sheet film' }
];

// Optical colour filters (AgBr hue set: red, orange, yellow, green, aqua, blue, purple, magenta)
const COLOUR_FILTERS = [
  { id: 'none', name: 'NONE', wavelength: 'ALL', hex: '#888888', weights: [0.299, 0.587, 0.114] },
  { id: 'red', name: 'RED', wavelength: '650nm', hex: '#E53935', weights: [0.85, 0.10, 0.05] },
  { id: 'orange', name: 'ORANGE', wavelength: '590nm', hex: '#FB8C00', weights: [0.70, 0.25, 0.05] },
  { id: 'yellow', name: 'YELLOW', wavelength: '570nm', hex: '#FDD835', weights: [0.45, 0.50, 0.05] },
  { id: 'green', name: 'GREEN', wavelength: '530nm', hex: '#43A047', weights: [0.15, 0.75, 0.10] },
  { id: 'aqua', name: 'AQUA', wavelength: '490nm', hex: '#00ACC1', weights: [0.05, 0.55, 0.40] },
  { id: 'blue', name: 'BLUE', wavelength: '450nm', hex: '#1E88E5', weights: [0.05, 0.15, 0.80] },
  { id: 'purple', name: 'PURPLE', wavelength: '420nm', hex: '#7E57C2', weights: [0.30, 0.05, 0.65] },
  { id: 'magenta', name: 'MAGENTA', wavelength: 'MIX', hex: '#D81B60', weights: [0.60, 0.05, 0.35] }
];

/**
 * Sample a 5-point tone curve (0…255 [input, output] pairs) at x in 0…1, returning 0…1.
 * Natural cubic spline through the points (the way CIToneCurve interpolates),
 * flat outside the first / last point.
 */
function buildToneCurveSpline(points) {
  const xs = points.map(p => p[0] / 255);
  const ys = points.map(p => p[1] / 255);
  const n = xs.length;
  const h = [], alpha = [0];
  for (let i = 0; i < n - 1; i++) h.push(Math.max(1e-6, xs[i + 1] - xs[i]));
  for (let i = 1; i < n - 1; i++) {
    alpha.push((3 / h[i]) * (ys[i + 1] - ys[i]) - (3 / h[i - 1]) * (ys[i] - ys[i - 1]));
  }
  const l = [1], mu = [0], z = [0];
  for (let i = 1; i < n - 1; i++) {
    l[i] = 2 * (xs[i + 1] - xs[i - 1]) - h[i - 1] * mu[i - 1];
    mu[i] = h[i] / l[i];
    z[i] = (alpha[i] - h[i - 1] * z[i - 1]) / l[i];
  }
  const c = new Array(n).fill(0), b = [], d = [];
  for (let j = n - 2; j >= 0; j--) {
    c[j] = j === 0 ? 0 : z[j] - mu[j] * c[j + 1];
    b[j] = (ys[j + 1] - ys[j]) / h[j] - (h[j] * (c[j + 1] + 2 * c[j])) / 3;
    d[j] = (c[j + 1] - c[j]) / (3 * h[j]);
  }
  return (x) => {
    if (x <= xs[0]) return ys[0];
    if (x >= xs[n - 1]) return ys[n - 1];
    let j = 0;
    while (j < n - 2 && x > xs[j + 1]) j++;
    const dx = x - xs[j];
    return Math.min(1, Math.max(0, ys[j] + b[j] * dx + c[j] * dx * dx + d[j] * dx * dx * dx));
  };
}

function sampleToneCurve(points, x) {
  return buildToneCurveSpline(points)(x);
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { FILM_PRESETS, FILM_SIZES, COLOUR_FILTERS, buildToneCurveSpline, sampleToneCurve };
}

export type SizedVariant = {
  src: string;
  width: number;
  height: number;
};

export type SizedImage = {
  gallery?: readonly SizedVariant[];
  lightbox?: readonly SizedVariant[];
  press?: readonly SizedVariant[];
  thumb?: SizedVariant;
};

export const sizedImages: Record<string, SizedImage> = {
  "/home/hero.jpg": {
    "gallery": [
      {
        "src": "/sized/home/hero-gallery-768.webp",
        "width": 768,
        "height": 1024
      },
      {
        "src": "/sized/home/hero-gallery-1280.webp",
        "width": 1280,
        "height": 1707
      },
      {
        "src": "/sized/home/hero-gallery-1536.webp",
        "width": 1400,
        "height": 1867
      }
    ]
  },
  "/works/IMG_2321.jpg": {
    "gallery": [
      {
        "src": "/sized/works/IMG_2321-gallery-768.webp",
        "width": 768,
        "height": 1024
      },
      {
        "src": "/sized/works/IMG_2321-gallery-1280.webp",
        "width": 1280,
        "height": 1707
      },
      {
        "src": "/sized/works/IMG_2321-gallery-1536.webp",
        "width": 1536,
        "height": 2048
      }
    ]
  },
  "/works/01.AKL.png": {
    "gallery": [
      {
        "src": "/sized/works/01.AKL-gallery-768.webp",
        "width": 768,
        "height": 508
      },
      {
        "src": "/sized/works/01.AKL-gallery-1280.webp",
        "width": 1024,
        "height": 678
      }
    ],
    "lightbox": [
      {
        "src": "/sized/works/01.AKL-lightbox-1280.webp",
        "width": 1024,
        "height": 678
      }
    ],
    "thumb": {
      "src": "/sized/works/01.AKL-thumb-144.webp",
      "width": 144,
      "height": 95
    }
  },
  "/works/04.AKL.png": {
    "gallery": [
      {
        "src": "/sized/works/04.AKL-gallery-768.webp",
        "width": 768,
        "height": 512
      },
      {
        "src": "/sized/works/04.AKL-gallery-1280.webp",
        "width": 1024,
        "height": 682
      }
    ],
    "lightbox": [
      {
        "src": "/sized/works/04.AKL-lightbox-1280.webp",
        "width": 1024,
        "height": 682
      }
    ],
    "thumb": {
      "src": "/sized/works/04.AKL-thumb-144.webp",
      "width": 144,
      "height": 96
    }
  },
  "/works/untitled-magenta-2026.jpg": {
    "gallery": [
      {
        "src": "/sized/works/untitled-magenta-2026-gallery-768.webp",
        "width": 768,
        "height": 579
      },
      {
        "src": "/sized/works/untitled-magenta-2026-gallery-1280.webp",
        "width": 1024,
        "height": 772
      }
    ],
    "thumb": {
      "src": "/sized/works/untitled-magenta-2026-thumb-144.webp",
      "width": 144,
      "height": 109
    }
  },
  "/works/untitled-umber-paper-2026.jpg": {
    "gallery": [
      {
        "src": "/sized/works/untitled-umber-paper-2026-gallery-768.webp",
        "width": 768,
        "height": 616
      },
      {
        "src": "/sized/works/untitled-umber-paper-2026-gallery-1280.webp",
        "width": 1024,
        "height": 822
      }
    ],
    "thumb": {
      "src": "/sized/works/untitled-umber-paper-2026-thumb-144.webp",
      "width": 144,
      "height": 116
    }
  },
  "/works/untitled-plum-grid-2026.jpg": {
    "gallery": [
      {
        "src": "/sized/works/untitled-plum-grid-2026-gallery-768.webp",
        "width": 768,
        "height": 610
      },
      {
        "src": "/sized/works/untitled-plum-grid-2026-gallery-1280.webp",
        "width": 1024,
        "height": 814
      }
    ],
    "thumb": {
      "src": "/sized/works/untitled-plum-grid-2026-thumb-144.webp",
      "width": 144,
      "height": 114
    }
  },
  "/works/untitled-canvas-2026.jpg": {
    "gallery": [
      {
        "src": "/sized/works/untitled-canvas-2026-gallery-768.webp",
        "width": 768,
        "height": 576
      },
      {
        "src": "/sized/works/untitled-canvas-2026-gallery-1280.webp",
        "width": 1024,
        "height": 768
      }
    ],
    "thumb": {
      "src": "/sized/works/untitled-canvas-2026-thumb-144.webp",
      "width": 144,
      "height": 108
    }
  },
  "/works/IMG_2083.png": {
    "gallery": [
      {
        "src": "/sized/works/IMG_2083-gallery-768.webp",
        "width": 768,
        "height": 975
      },
      {
        "src": "/sized/works/IMG_2083-gallery-1280.webp",
        "width": 807,
        "height": 1024
      }
    ],
    "lightbox": [
      {
        "src": "/sized/works/IMG_2083-lightbox-1280.webp",
        "width": 807,
        "height": 1024
      }
    ],
    "thumb": {
      "src": "/sized/works/IMG_2083-thumb-144.webp",
      "width": 144,
      "height": 183
    }
  },
  "/works/02.AKL.png": {
    "gallery": [
      {
        "src": "/sized/works/02.AKL-gallery-768.webp",
        "width": 768,
        "height": 532
      },
      {
        "src": "/sized/works/02.AKL-gallery-1280.webp",
        "width": 1024,
        "height": 710
      }
    ],
    "lightbox": [
      {
        "src": "/sized/works/02.AKL-lightbox-1280.webp",
        "width": 1024,
        "height": 710
      }
    ],
    "thumb": {
      "src": "/sized/works/02.AKL-thumb-144.webp",
      "width": 144,
      "height": 100
    }
  },
  "/works/IMG_9265.png": {
    "gallery": [
      {
        "src": "/sized/works/IMG_9265-gallery-768.webp",
        "width": 768,
        "height": 596
      },
      {
        "src": "/sized/works/IMG_9265-gallery-1280.webp",
        "width": 1024,
        "height": 794
      }
    ],
    "lightbox": [
      {
        "src": "/sized/works/IMG_9265-lightbox-1280.webp",
        "width": 1024,
        "height": 794
      }
    ],
    "thumb": {
      "src": "/sized/works/IMG_9265-thumb-144.webp",
      "width": 144,
      "height": 112
    }
  },
  "/works/copper.png": {
    "gallery": [
      {
        "src": "/sized/works/copper-gallery-768.webp",
        "width": 768,
        "height": 977
      },
      {
        "src": "/sized/works/copper-gallery-1280.webp",
        "width": 805,
        "height": 1024
      }
    ],
    "lightbox": [
      {
        "src": "/sized/works/copper-lightbox-1280.webp",
        "width": 805,
        "height": 1024
      }
    ],
    "thumb": {
      "src": "/sized/works/copper-thumb-144.webp",
      "width": 144,
      "height": 183
    }
  },
  "/works/untitled-2026.png": {
    "gallery": [
      {
        "src": "/sized/works/untitled-2026-gallery-768.webp",
        "width": 768,
        "height": 580
      },
      {
        "src": "/sized/works/untitled-2026-gallery-1280.webp",
        "width": 1024,
        "height": 774
      }
    ],
    "lightbox": [
      {
        "src": "/sized/works/untitled-2026-lightbox-1280.webp",
        "width": 1024,
        "height": 774
      }
    ],
    "thumb": {
      "src": "/sized/works/untitled-2026-thumb-144.webp",
      "width": 144,
      "height": 109
    }
  },
  "/works/untitled-grid-2026.png": {
    "gallery": [
      {
        "src": "/sized/works/untitled-grid-2026-gallery-768.webp",
        "width": 768,
        "height": 576
      },
      {
        "src": "/sized/works/untitled-grid-2026-gallery-1280.webp",
        "width": 1024,
        "height": 768
      }
    ],
    "lightbox": [
      {
        "src": "/sized/works/untitled-grid-2026-lightbox-1280.webp",
        "width": 1024,
        "height": 768
      }
    ],
    "thumb": {
      "src": "/sized/works/untitled-grid-2026-thumb-144.webp",
      "width": 144,
      "height": 108
    }
  },
  "/works/03.AKL.png": {
    "gallery": [
      {
        "src": "/sized/works/03.AKL-gallery-768.webp",
        "width": 768,
        "height": 525
      },
      {
        "src": "/sized/works/03.AKL-gallery-1280.webp",
        "width": 1024,
        "height": 700
      }
    ],
    "lightbox": [
      {
        "src": "/sized/works/03.AKL-lightbox-1280.webp",
        "width": 1024,
        "height": 700
      }
    ],
    "thumb": {
      "src": "/sized/works/03.AKL-thumb-144.webp",
      "width": 144,
      "height": 98
    }
  },
  "/works/DSCF3867.png": {
    "gallery": [
      {
        "src": "/sized/works/DSCF3867-gallery-768.webp",
        "width": 768,
        "height": 512
      },
      {
        "src": "/sized/works/DSCF3867-gallery-1280.webp",
        "width": 1024,
        "height": 682
      }
    ],
    "lightbox": [
      {
        "src": "/sized/works/DSCF3867-lightbox-1280.webp",
        "width": 1024,
        "height": 682
      }
    ],
    "thumb": {
      "src": "/sized/works/DSCF3867-thumb-144.webp",
      "width": 144,
      "height": 96
    }
  },
  "/works/IMG_7396.jpg": {
    "gallery": [
      {
        "src": "/sized/works/IMG_7396-gallery-768.webp",
        "width": 768,
        "height": 550
      },
      {
        "src": "/sized/works/IMG_7396-gallery-1280.webp",
        "width": 1280,
        "height": 916
      },
      {
        "src": "/sized/works/IMG_7396-gallery-1536.webp",
        "width": 1536,
        "height": 1099
      }
    ],
    "lightbox": [
      {
        "src": "/sized/works/IMG_7396-lightbox-1280.webp",
        "width": 1280,
        "height": 916
      },
      {
        "src": "/sized/works/IMG_7396-lightbox-2048.webp",
        "width": 2048,
        "height": 1466
      }
    ],
    "thumb": {
      "src": "/sized/works/IMG_7396-thumb-144.webp",
      "width": 144,
      "height": 103
    }
  },
  "/works/about-studio.jpg": {
    "gallery": [
      {
        "src": "/sized/works/about-studio-gallery-768.webp",
        "width": 768,
        "height": 631
      },
      {
        "src": "/sized/works/about-studio-gallery-1280.webp",
        "width": 1024,
        "height": 841
      }
    ]
  },
  "/works/exhibition-installation.jpeg": {
    "gallery": [
      {
        "src": "/sized/works/exhibition-installation-gallery-768.webp",
        "width": 768,
        "height": 512
      },
      {
        "src": "/sized/works/exhibition-installation-gallery-1280.webp",
        "width": 1280,
        "height": 853
      }
    ]
  },
  "/works/exhibition-img-2901.jpg": {
    "gallery": [
      {
        "src": "/sized/works/exhibition-img-2901-gallery-768.webp",
        "width": 768,
        "height": 1027
      },
      {
        "src": "/sized/works/exhibition-img-2901-gallery-1280.webp",
        "width": 1280,
        "height": 1711
      },
      {
        "src": "/sized/works/exhibition-img-2901-gallery-1536.webp",
        "width": 1536,
        "height": 2054
      }
    ]
  },
  "/works/exhibition.jpg": {
    "gallery": [
      {
        "src": "/sized/works/exhibition-gallery-768.webp",
        "width": 768,
        "height": 512
      },
      {
        "src": "/sized/works/exhibition-gallery-1280.webp",
        "width": 1024,
        "height": 682
      }
    ]
  },
  "/works/untitled-magenta-2026-full.jpg": {
    "lightbox": [
      {
        "src": "/sized/works/untitled-magenta-2026-full-lightbox-1280.webp",
        "width": 1280,
        "height": 965
      },
      {
        "src": "/sized/works/untitled-magenta-2026-full-lightbox-2048.webp",
        "width": 1800,
        "height": 1357
      }
    ]
  },
  "/works/untitled-umber-paper-2026-full.jpg": {
    "lightbox": [
      {
        "src": "/sized/works/untitled-umber-paper-2026-full-lightbox-1280.webp",
        "width": 1280,
        "height": 1028
      },
      {
        "src": "/sized/works/untitled-umber-paper-2026-full-lightbox-2048.webp",
        "width": 1800,
        "height": 1445
      }
    ]
  },
  "/works/untitled-plum-grid-2026-full.jpg": {
    "lightbox": [
      {
        "src": "/sized/works/untitled-plum-grid-2026-full-lightbox-1280.webp",
        "width": 1280,
        "height": 1018
      },
      {
        "src": "/sized/works/untitled-plum-grid-2026-full-lightbox-2048.webp",
        "width": 1800,
        "height": 1431
      }
    ]
  },
  "/works/untitled-canvas-2026-full.jpg": {
    "lightbox": [
      {
        "src": "/sized/works/untitled-canvas-2026-full-lightbox-1280.webp",
        "width": 1280,
        "height": 960
      },
      {
        "src": "/sized/works/untitled-canvas-2026-full-lightbox-2048.webp",
        "width": 1800,
        "height": 1350
      }
    ]
  },
  "/press/niche-there-will-be-blood.jpg": {
    "press": [
      {
        "src": "/sized/press/niche-there-will-be-blood-press-320.webp",
        "width": 320,
        "height": 320
      },
      {
        "src": "/sized/press/niche-there-will-be-blood-press-640.webp",
        "width": 640,
        "height": 640
      }
    ]
  }
};

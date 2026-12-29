export type SizedVariant = {
  src: string;
  width: number;
  height: number;
};

export type SizedImage = {
  gallery?: readonly SizedVariant[];
  galleryAvif?: readonly SizedVariant[];
  lightbox?: readonly SizedVariant[];
  press?: readonly SizedVariant[];
  thumb?: SizedVariant;
};

export const sizedImages: Record<string, SizedImage> = {
  "/home/hero.jpg": {
    "gallery": [
      {
        "src": "/sized/home/hero-gallery-768.webp?v=22f03a9f",
        "width": 768,
        "height": 1024
      },
      {
        "src": "/sized/home/hero-gallery-1080.webp?v=4c6789af",
        "width": 1080,
        "height": 1440
      },
      {
        "src": "/sized/home/hero-gallery-1280.webp?v=d99fc416",
        "width": 1280,
        "height": 1707
      },
      {
        "src": "/sized/home/hero-gallery-1536.webp?v=7e7b1815",
        "width": 1400,
        "height": 1867
      }
    ],
    "galleryAvif": [
      {
        "src": "/sized/home/hero-gallery-768.avif?v=eee68989",
        "width": 768,
        "height": 1024
      },
      {
        "src": "/sized/home/hero-gallery-1080.avif?v=2ff7d2ae",
        "width": 1080,
        "height": 1440
      },
      {
        "src": "/sized/home/hero-gallery-1280.avif?v=95d60cc4",
        "width": 1280,
        "height": 1707
      },
      {
        "src": "/sized/home/hero-gallery-1536.avif?v=ce7878ef",
        "width": 1400,
        "height": 1867
      }
    ]
  },
  "/works/IMG_2321.jpg": {
    "gallery": [
      {
        "src": "/sized/works/IMG_2321-gallery-768.webp?v=987311ed",
        "width": 768,
        "height": 1024
      },
      {
        "src": "/sized/works/IMG_2321-gallery-1080.webp?v=2eb63d17",
        "width": 1080,
        "height": 1440
      },
      {
        "src": "/sized/works/IMG_2321-gallery-1280.webp?v=3976a0e7",
        "width": 1280,
        "height": 1707
      },
      {
        "src": "/sized/works/IMG_2321-gallery-1536.webp?v=69cd9fb6",
        "width": 1536,
        "height": 2048
      }
    ],
    "galleryAvif": [
      {
        "src": "/sized/works/IMG_2321-gallery-768.avif?v=5c9269dc",
        "width": 768,
        "height": 1024
      },
      {
        "src": "/sized/works/IMG_2321-gallery-1080.avif?v=997d2be9",
        "width": 1080,
        "height": 1440
      },
      {
        "src": "/sized/works/IMG_2321-gallery-1280.avif?v=c99e9bcb",
        "width": 1280,
        "height": 1707
      },
      {
        "src": "/sized/works/IMG_2321-gallery-1536.avif?v=9110b794",
        "width": 1536,
        "height": 2048
      }
    ]
  },
  "/works/01.AKL.png": {
    "gallery": [
      {
        "src": "/sized/works/01.AKL-gallery-768.webp?v=54fe4d4b",
        "width": 768,
        "height": 508
      },
      {
        "src": "/sized/works/01.AKL-gallery-1280.webp?v=94e24812",
        "width": 1024,
        "height": 678
      }
    ],
    "lightbox": [
      {
        "src": "/sized/works/01.AKL-lightbox-1280.webp?v=94e24812",
        "width": 1024,
        "height": 678
      }
    ],
    "thumb": {
      "src": "/sized/works/01.AKL-thumb-144.webp?v=69296d1b",
      "width": 144,
      "height": 95
    }
  },
  "/works/04.AKL.png": {
    "gallery": [
      {
        "src": "/sized/works/04.AKL-gallery-768.webp?v=8d77dfd3",
        "width": 768,
        "height": 512
      },
      {
        "src": "/sized/works/04.AKL-gallery-1280.webp?v=b60a8554",
        "width": 1024,
        "height": 682
      }
    ],
    "lightbox": [
      {
        "src": "/sized/works/04.AKL-lightbox-1280.webp?v=b60a8554",
        "width": 1024,
        "height": 682
      }
    ],
    "thumb": {
      "src": "/sized/works/04.AKL-thumb-144.webp?v=8d32724b",
      "width": 144,
      "height": 96
    }
  },
  "/works/untitled-magenta-2026.jpg": {
    "gallery": [
      {
        "src": "/sized/works/untitled-magenta-2026-gallery-768.webp?v=ba14f91e",
        "width": 768,
        "height": 579
      },
      {
        "src": "/sized/works/untitled-magenta-2026-gallery-1280.webp?v=c722efb9",
        "width": 1024,
        "height": 772
      }
    ],
    "thumb": {
      "src": "/sized/works/untitled-magenta-2026-thumb-144.webp?v=17681cfd",
      "width": 144,
      "height": 109
    }
  },
  "/works/untitled-umber-paper-2026.jpg": {
    "gallery": [
      {
        "src": "/sized/works/untitled-umber-paper-2026-gallery-768.webp?v=573f5888",
        "width": 768,
        "height": 616
      },
      {
        "src": "/sized/works/untitled-umber-paper-2026-gallery-1280.webp?v=1c4b360f",
        "width": 1024,
        "height": 822
      }
    ],
    "thumb": {
      "src": "/sized/works/untitled-umber-paper-2026-thumb-144.webp?v=f743426c",
      "width": 144,
      "height": 116
    }
  },
  "/works/untitled-plum-grid-2026.jpg": {
    "gallery": [
      {
        "src": "/sized/works/untitled-plum-grid-2026-gallery-768.webp?v=cbec8129",
        "width": 768,
        "height": 610
      },
      {
        "src": "/sized/works/untitled-plum-grid-2026-gallery-1280.webp?v=0419b348",
        "width": 1024,
        "height": 814
      }
    ],
    "thumb": {
      "src": "/sized/works/untitled-plum-grid-2026-thumb-144.webp?v=fadbcb28",
      "width": 144,
      "height": 114
    }
  },
  "/works/untitled-canvas-2026.jpg": {
    "gallery": [
      {
        "src": "/sized/works/untitled-canvas-2026-gallery-768.webp?v=63b73e2d",
        "width": 768,
        "height": 576
      },
      {
        "src": "/sized/works/untitled-canvas-2026-gallery-1280.webp?v=96b9181a",
        "width": 1024,
        "height": 768
      }
    ],
    "thumb": {
      "src": "/sized/works/untitled-canvas-2026-thumb-144.webp?v=4b57d7f8",
      "width": 144,
      "height": 108
    }
  },
  "/works/IMG_2083.png": {
    "gallery": [
      {
        "src": "/sized/works/IMG_2083-gallery-768.webp?v=f441c543",
        "width": 768,
        "height": 975
      },
      {
        "src": "/sized/works/IMG_2083-gallery-1280.webp?v=28709108",
        "width": 807,
        "height": 1024
      }
    ],
    "lightbox": [
      {
        "src": "/sized/works/IMG_2083-lightbox-1280.webp?v=28709108",
        "width": 807,
        "height": 1024
      }
    ],
    "thumb": {
      "src": "/sized/works/IMG_2083-thumb-144.webp?v=7817eaea",
      "width": 144,
      "height": 183
    }
  },
  "/works/02.AKL.png": {
    "gallery": [
      {
        "src": "/sized/works/02.AKL-gallery-768.webp?v=d9f471a6",
        "width": 768,
        "height": 532
      },
      {
        "src": "/sized/works/02.AKL-gallery-1280.webp?v=84f60592",
        "width": 1024,
        "height": 710
      }
    ],
    "lightbox": [
      {
        "src": "/sized/works/02.AKL-lightbox-1280.webp?v=84f60592",
        "width": 1024,
        "height": 710
      }
    ],
    "thumb": {
      "src": "/sized/works/02.AKL-thumb-144.webp?v=897d1571",
      "width": 144,
      "height": 100
    }
  },
  "/works/IMG_9265.png": {
    "gallery": [
      {
        "src": "/sized/works/IMG_9265-gallery-768.webp?v=dca987bf",
        "width": 768,
        "height": 596
      },
      {
        "src": "/sized/works/IMG_9265-gallery-1280.webp?v=f9633855",
        "width": 1024,
        "height": 794
      }
    ],
    "lightbox": [
      {
        "src": "/sized/works/IMG_9265-lightbox-1280.webp?v=f9633855",
        "width": 1024,
        "height": 794
      }
    ],
    "thumb": {
      "src": "/sized/works/IMG_9265-thumb-144.webp?v=896bad8e",
      "width": 144,
      "height": 112
    }
  },
  "/works/copper.png": {
    "gallery": [
      {
        "src": "/sized/works/copper-gallery-768.webp?v=0949d4dc",
        "width": 768,
        "height": 977
      },
      {
        "src": "/sized/works/copper-gallery-1280.webp?v=82c39c3c",
        "width": 805,
        "height": 1024
      }
    ],
    "lightbox": [
      {
        "src": "/sized/works/copper-lightbox-1280.webp?v=82c39c3c",
        "width": 805,
        "height": 1024
      }
    ],
    "thumb": {
      "src": "/sized/works/copper-thumb-144.webp?v=8a1dfc30",
      "width": 144,
      "height": 183
    }
  },
  "/works/untitled-2026.png": {
    "gallery": [
      {
        "src": "/sized/works/untitled-2026-gallery-768.webp?v=e63de962",
        "width": 768,
        "height": 580
      },
      {
        "src": "/sized/works/untitled-2026-gallery-1280.webp?v=f801e931",
        "width": 1024,
        "height": 774
      }
    ],
    "lightbox": [
      {
        "src": "/sized/works/untitled-2026-lightbox-1280.webp?v=f801e931",
        "width": 1024,
        "height": 774
      }
    ],
    "thumb": {
      "src": "/sized/works/untitled-2026-thumb-144.webp?v=d1a74a33",
      "width": 144,
      "height": 109
    }
  },
  "/works/untitled-grid-2026.png": {
    "gallery": [
      {
        "src": "/sized/works/untitled-grid-2026-gallery-768.webp?v=1d5569e4",
        "width": 768,
        "height": 576
      },
      {
        "src": "/sized/works/untitled-grid-2026-gallery-1280.webp?v=4a6ce182",
        "width": 1024,
        "height": 768
      }
    ],
    "lightbox": [
      {
        "src": "/sized/works/untitled-grid-2026-lightbox-1280.webp?v=4a6ce182",
        "width": 1024,
        "height": 768
      }
    ],
    "thumb": {
      "src": "/sized/works/untitled-grid-2026-thumb-144.webp?v=8edef566",
      "width": 144,
      "height": 108
    }
  },
  "/works/03.AKL.png": {
    "gallery": [
      {
        "src": "/sized/works/03.AKL-gallery-768.webp?v=c2852883",
        "width": 768,
        "height": 525
      },
      {
        "src": "/sized/works/03.AKL-gallery-1280.webp?v=0edbc23e",
        "width": 1024,
        "height": 700
      }
    ],
    "lightbox": [
      {
        "src": "/sized/works/03.AKL-lightbox-1280.webp?v=0edbc23e",
        "width": 1024,
        "height": 700
      }
    ],
    "thumb": {
      "src": "/sized/works/03.AKL-thumb-144.webp?v=6d88a999",
      "width": 144,
      "height": 98
    }
  },
  "/works/DSCF3867.png": {
    "gallery": [
      {
        "src": "/sized/works/DSCF3867-gallery-768.webp?v=68a026f5",
        "width": 768,
        "height": 512
      },
      {
        "src": "/sized/works/DSCF3867-gallery-1280.webp?v=92e5996a",
        "width": 1024,
        "height": 682
      }
    ],
    "lightbox": [
      {
        "src": "/sized/works/DSCF3867-lightbox-1280.webp?v=92e5996a",
        "width": 1024,
        "height": 682
      }
    ],
    "thumb": {
      "src": "/sized/works/DSCF3867-thumb-144.webp?v=17b1010c",
      "width": 144,
      "height": 96
    }
  },
  "/works/IMG_7396.jpg": {
    "gallery": [
      {
        "src": "/sized/works/IMG_7396-gallery-768.webp?v=e705737e",
        "width": 768,
        "height": 550
      },
      {
        "src": "/sized/works/IMG_7396-gallery-1080.webp?v=6174f1f4",
        "width": 1080,
        "height": 773
      },
      {
        "src": "/sized/works/IMG_7396-gallery-1280.webp?v=c77fbe5e",
        "width": 1280,
        "height": 916
      },
      {
        "src": "/sized/works/IMG_7396-gallery-1536.webp?v=b4bf5a74",
        "width": 1536,
        "height": 1099
      }
    ],
    "lightbox": [
      {
        "src": "/sized/works/IMG_7396-lightbox-1280.webp?v=c77fbe5e",
        "width": 1280,
        "height": 916
      },
      {
        "src": "/sized/works/IMG_7396-lightbox-2048.webp?v=43f1b1d9",
        "width": 2048,
        "height": 1466
      }
    ],
    "thumb": {
      "src": "/sized/works/IMG_7396-thumb-144.webp?v=5d863826",
      "width": 144,
      "height": 103
    }
  },
  "/works/about-studio.jpg": {
    "gallery": [
      {
        "src": "/sized/works/about-studio-gallery-768.webp?v=a7ed1b94",
        "width": 768,
        "height": 631
      },
      {
        "src": "/sized/works/about-studio-gallery-1280.webp?v=b07de84c",
        "width": 1024,
        "height": 841
      }
    ]
  },
  "/works/exhibition-installation.jpeg": {
    "gallery": [
      {
        "src": "/sized/works/exhibition-installation-gallery-768.webp?v=b97b1007",
        "width": 768,
        "height": 512
      },
      {
        "src": "/sized/works/exhibition-installation-gallery-1080.webp?v=6d819d5a",
        "width": 1080,
        "height": 720
      },
      {
        "src": "/sized/works/exhibition-installation-gallery-1280.webp?v=c8980a90",
        "width": 1280,
        "height": 853
      }
    ]
  },
  "/works/exhibition-img-2901.jpg": {
    "gallery": [
      {
        "src": "/sized/works/exhibition-img-2901-gallery-768.webp?v=f840cfd1",
        "width": 768,
        "height": 1027
      },
      {
        "src": "/sized/works/exhibition-img-2901-gallery-1024.webp?v=b581d233",
        "width": 1024,
        "height": 1369
      }
    ]
  },
  "/works/exhibition.jpg": {
    "gallery": [
      {
        "src": "/sized/works/exhibition-gallery-768.webp?v=0a4a0b5b",
        "width": 768,
        "height": 512
      },
      {
        "src": "/sized/works/exhibition-gallery-1280.webp?v=ffafe6d9",
        "width": 1024,
        "height": 682
      }
    ]
  },
  "/works/untitled-magenta-2026-full.jpg": {
    "lightbox": [
      {
        "src": "/sized/works/untitled-magenta-2026-full-lightbox-1280.webp?v=674e94b2",
        "width": 1280,
        "height": 965
      },
      {
        "src": "/sized/works/untitled-magenta-2026-full-lightbox-2048.webp?v=22adc763",
        "width": 1800,
        "height": 1357
      }
    ]
  },
  "/works/untitled-umber-paper-2026-full.jpg": {
    "lightbox": [
      {
        "src": "/sized/works/untitled-umber-paper-2026-full-lightbox-1280.webp?v=ccd2cbb2",
        "width": 1280,
        "height": 1028
      },
      {
        "src": "/sized/works/untitled-umber-paper-2026-full-lightbox-2048.webp?v=2341cdf0",
        "width": 1800,
        "height": 1445
      }
    ]
  },
  "/works/untitled-plum-grid-2026-full.jpg": {
    "lightbox": [
      {
        "src": "/sized/works/untitled-plum-grid-2026-full-lightbox-1280.webp?v=5a1507c5",
        "width": 1280,
        "height": 1018
      },
      {
        "src": "/sized/works/untitled-plum-grid-2026-full-lightbox-2048.webp?v=d51466a6",
        "width": 1800,
        "height": 1431
      }
    ]
  },
  "/works/untitled-canvas-2026-full.jpg": {
    "lightbox": [
      {
        "src": "/sized/works/untitled-canvas-2026-full-lightbox-1280.webp?v=ced436a1",
        "width": 1280,
        "height": 960
      },
      {
        "src": "/sized/works/untitled-canvas-2026-full-lightbox-2048.webp?v=6d74a076",
        "width": 1800,
        "height": 1350
      }
    ]
  },
  "/press/niche-there-will-be-blood.jpg": {
    "press": [
      {
        "src": "/sized/press/niche-there-will-be-blood-press-320.webp?v=fbc0ba6d",
        "width": 320,
        "height": 320
      },
      {
        "src": "/sized/press/niche-there-will-be-blood-press-640.webp?v=25468995",
        "width": 640,
        "height": 640
      }
    ]
  }
};

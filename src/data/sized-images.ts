export type SizedVariant = {
  src: string;
  avif: string;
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
        "src": "/sized/home/hero-gallery-480.webp",
        "avif": "/sized/home/hero-gallery-480.avif",
        "width": 480,
        "height": 640
      },
      {
        "src": "/sized/home/hero-gallery-640.webp",
        "avif": "/sized/home/hero-gallery-640.avif",
        "width": 640,
        "height": 853
      },
      {
        "src": "/sized/home/hero-gallery-828.webp",
        "avif": "/sized/home/hero-gallery-828.avif",
        "width": 828,
        "height": 1104
      },
      {
        "src": "/sized/home/hero-gallery-1080.webp",
        "avif": "/sized/home/hero-gallery-1080.avif",
        "width": 1080,
        "height": 1440
      },
      {
        "src": "/sized/home/hero-gallery-1280.webp",
        "avif": "/sized/home/hero-gallery-1280.avif",
        "width": 1280,
        "height": 1707
      },
      {
        "src": "/sized/home/hero-gallery-1536.webp",
        "avif": "/sized/home/hero-gallery-1536.avif",
        "width": 1400,
        "height": 1867
      }
    ]
  },
  "/works/IMG_2321.jpg": {
    "gallery": [
      {
        "src": "/sized/works/IMG_2321-gallery-480.webp",
        "avif": "/sized/works/IMG_2321-gallery-480.avif",
        "width": 480,
        "height": 640
      },
      {
        "src": "/sized/works/IMG_2321-gallery-640.webp",
        "avif": "/sized/works/IMG_2321-gallery-640.avif",
        "width": 640,
        "height": 853
      },
      {
        "src": "/sized/works/IMG_2321-gallery-828.webp",
        "avif": "/sized/works/IMG_2321-gallery-828.avif",
        "width": 828,
        "height": 1104
      },
      {
        "src": "/sized/works/IMG_2321-gallery-1080.webp",
        "avif": "/sized/works/IMG_2321-gallery-1080.avif",
        "width": 1080,
        "height": 1440
      },
      {
        "src": "/sized/works/IMG_2321-gallery-1280.webp",
        "avif": "/sized/works/IMG_2321-gallery-1280.avif",
        "width": 1280,
        "height": 1707
      },
      {
        "src": "/sized/works/IMG_2321-gallery-1536.webp",
        "avif": "/sized/works/IMG_2321-gallery-1536.avif",
        "width": 1536,
        "height": 2048
      }
    ]
  },
  "/works/01.AKL.png": {
    "gallery": [
      {
        "src": "/sized/works/01.AKL-gallery-480.webp",
        "avif": "/sized/works/01.AKL-gallery-480.avif",
        "width": 480,
        "height": 318
      },
      {
        "src": "/sized/works/01.AKL-gallery-640.webp",
        "avif": "/sized/works/01.AKL-gallery-640.avif",
        "width": 640,
        "height": 424
      },
      {
        "src": "/sized/works/01.AKL-gallery-828.webp",
        "avif": "/sized/works/01.AKL-gallery-828.avif",
        "width": 828,
        "height": 548
      },
      {
        "src": "/sized/works/01.AKL-gallery-1080.webp",
        "avif": "/sized/works/01.AKL-gallery-1080.avif",
        "width": 1024,
        "height": 678
      }
    ],
    "lightbox": [
      {
        "src": "/sized/works/01.AKL-lightbox-828.webp",
        "avif": "/sized/works/01.AKL-lightbox-828.avif",
        "width": 828,
        "height": 548
      },
      {
        "src": "/sized/works/01.AKL-lightbox-1280.webp",
        "avif": "/sized/works/01.AKL-lightbox-1280.avif",
        "width": 1024,
        "height": 678
      }
    ],
    "thumb": {
      "src": "/sized/works/01.AKL-thumb-144.webp",
      "avif": "/sized/works/01.AKL-thumb-144.avif",
      "width": 144,
      "height": 95
    }
  },
  "/works/04.AKL.png": {
    "gallery": [
      {
        "src": "/sized/works/04.AKL-gallery-480.webp",
        "avif": "/sized/works/04.AKL-gallery-480.avif",
        "width": 480,
        "height": 320
      },
      {
        "src": "/sized/works/04.AKL-gallery-640.webp",
        "avif": "/sized/works/04.AKL-gallery-640.avif",
        "width": 640,
        "height": 426
      },
      {
        "src": "/sized/works/04.AKL-gallery-828.webp",
        "avif": "/sized/works/04.AKL-gallery-828.avif",
        "width": 828,
        "height": 551
      },
      {
        "src": "/sized/works/04.AKL-gallery-1080.webp",
        "avif": "/sized/works/04.AKL-gallery-1080.avif",
        "width": 1024,
        "height": 682
      }
    ],
    "lightbox": [
      {
        "src": "/sized/works/04.AKL-lightbox-828.webp",
        "avif": "/sized/works/04.AKL-lightbox-828.avif",
        "width": 828,
        "height": 551
      },
      {
        "src": "/sized/works/04.AKL-lightbox-1280.webp",
        "avif": "/sized/works/04.AKL-lightbox-1280.avif",
        "width": 1024,
        "height": 682
      }
    ],
    "thumb": {
      "src": "/sized/works/04.AKL-thumb-144.webp",
      "avif": "/sized/works/04.AKL-thumb-144.avif",
      "width": 144,
      "height": 96
    }
  },
  "/works/untitled-magenta-2026.jpg": {
    "gallery": [
      {
        "src": "/sized/works/untitled-magenta-2026-gallery-480.webp",
        "avif": "/sized/works/untitled-magenta-2026-gallery-480.avif",
        "width": 480,
        "height": 362
      },
      {
        "src": "/sized/works/untitled-magenta-2026-gallery-640.webp",
        "avif": "/sized/works/untitled-magenta-2026-gallery-640.avif",
        "width": 640,
        "height": 482
      },
      {
        "src": "/sized/works/untitled-magenta-2026-gallery-828.webp",
        "avif": "/sized/works/untitled-magenta-2026-gallery-828.avif",
        "width": 828,
        "height": 624
      },
      {
        "src": "/sized/works/untitled-magenta-2026-gallery-1080.webp",
        "avif": "/sized/works/untitled-magenta-2026-gallery-1080.avif",
        "width": 1024,
        "height": 772
      }
    ],
    "thumb": {
      "src": "/sized/works/untitled-magenta-2026-thumb-144.webp",
      "avif": "/sized/works/untitled-magenta-2026-thumb-144.avif",
      "width": 144,
      "height": 109
    }
  },
  "/works/untitled-umber-paper-2026.jpg": {
    "gallery": [
      {
        "src": "/sized/works/untitled-umber-paper-2026-gallery-480.webp",
        "avif": "/sized/works/untitled-umber-paper-2026-gallery-480.avif",
        "width": 480,
        "height": 385
      },
      {
        "src": "/sized/works/untitled-umber-paper-2026-gallery-640.webp",
        "avif": "/sized/works/untitled-umber-paper-2026-gallery-640.avif",
        "width": 640,
        "height": 514
      },
      {
        "src": "/sized/works/untitled-umber-paper-2026-gallery-828.webp",
        "avif": "/sized/works/untitled-umber-paper-2026-gallery-828.avif",
        "width": 828,
        "height": 665
      },
      {
        "src": "/sized/works/untitled-umber-paper-2026-gallery-1080.webp",
        "avif": "/sized/works/untitled-umber-paper-2026-gallery-1080.avif",
        "width": 1024,
        "height": 822
      }
    ],
    "thumb": {
      "src": "/sized/works/untitled-umber-paper-2026-thumb-144.webp",
      "avif": "/sized/works/untitled-umber-paper-2026-thumb-144.avif",
      "width": 144,
      "height": 116
    }
  },
  "/works/untitled-plum-grid-2026.jpg": {
    "gallery": [
      {
        "src": "/sized/works/untitled-plum-grid-2026-gallery-480.webp",
        "avif": "/sized/works/untitled-plum-grid-2026-gallery-480.avif",
        "width": 480,
        "height": 382
      },
      {
        "src": "/sized/works/untitled-plum-grid-2026-gallery-640.webp",
        "avif": "/sized/works/untitled-plum-grid-2026-gallery-640.avif",
        "width": 640,
        "height": 509
      },
      {
        "src": "/sized/works/untitled-plum-grid-2026-gallery-828.webp",
        "avif": "/sized/works/untitled-plum-grid-2026-gallery-828.avif",
        "width": 828,
        "height": 658
      },
      {
        "src": "/sized/works/untitled-plum-grid-2026-gallery-1080.webp",
        "avif": "/sized/works/untitled-plum-grid-2026-gallery-1080.avif",
        "width": 1024,
        "height": 814
      }
    ],
    "thumb": {
      "src": "/sized/works/untitled-plum-grid-2026-thumb-144.webp",
      "avif": "/sized/works/untitled-plum-grid-2026-thumb-144.avif",
      "width": 144,
      "height": 114
    }
  },
  "/works/untitled-canvas-2026.jpg": {
    "gallery": [
      {
        "src": "/sized/works/untitled-canvas-2026-gallery-480.webp",
        "avif": "/sized/works/untitled-canvas-2026-gallery-480.avif",
        "width": 480,
        "height": 360
      },
      {
        "src": "/sized/works/untitled-canvas-2026-gallery-640.webp",
        "avif": "/sized/works/untitled-canvas-2026-gallery-640.avif",
        "width": 640,
        "height": 480
      },
      {
        "src": "/sized/works/untitled-canvas-2026-gallery-828.webp",
        "avif": "/sized/works/untitled-canvas-2026-gallery-828.avif",
        "width": 828,
        "height": 621
      },
      {
        "src": "/sized/works/untitled-canvas-2026-gallery-1080.webp",
        "avif": "/sized/works/untitled-canvas-2026-gallery-1080.avif",
        "width": 1024,
        "height": 768
      }
    ],
    "thumb": {
      "src": "/sized/works/untitled-canvas-2026-thumb-144.webp",
      "avif": "/sized/works/untitled-canvas-2026-thumb-144.avif",
      "width": 144,
      "height": 108
    }
  },
  "/works/IMG_2083.png": {
    "gallery": [
      {
        "src": "/sized/works/IMG_2083-gallery-480.webp",
        "avif": "/sized/works/IMG_2083-gallery-480.avif",
        "width": 480,
        "height": 609
      },
      {
        "src": "/sized/works/IMG_2083-gallery-640.webp",
        "avif": "/sized/works/IMG_2083-gallery-640.avif",
        "width": 640,
        "height": 812
      },
      {
        "src": "/sized/works/IMG_2083-gallery-828.webp",
        "avif": "/sized/works/IMG_2083-gallery-828.avif",
        "width": 807,
        "height": 1024
      }
    ],
    "lightbox": [
      {
        "src": "/sized/works/IMG_2083-lightbox-828.webp",
        "avif": "/sized/works/IMG_2083-lightbox-828.avif",
        "width": 653,
        "height": 828
      },
      {
        "src": "/sized/works/IMG_2083-lightbox-1280.webp",
        "avif": "/sized/works/IMG_2083-lightbox-1280.avif",
        "width": 807,
        "height": 1024
      }
    ],
    "thumb": {
      "src": "/sized/works/IMG_2083-thumb-144.webp",
      "avif": "/sized/works/IMG_2083-thumb-144.avif",
      "width": 144,
      "height": 183
    }
  },
  "/works/02.AKL.png": {
    "gallery": [
      {
        "src": "/sized/works/02.AKL-gallery-480.webp",
        "avif": "/sized/works/02.AKL-gallery-480.avif",
        "width": 480,
        "height": 333
      },
      {
        "src": "/sized/works/02.AKL-gallery-640.webp",
        "avif": "/sized/works/02.AKL-gallery-640.avif",
        "width": 640,
        "height": 444
      },
      {
        "src": "/sized/works/02.AKL-gallery-828.webp",
        "avif": "/sized/works/02.AKL-gallery-828.avif",
        "width": 828,
        "height": 574
      },
      {
        "src": "/sized/works/02.AKL-gallery-1080.webp",
        "avif": "/sized/works/02.AKL-gallery-1080.avif",
        "width": 1024,
        "height": 710
      }
    ],
    "lightbox": [
      {
        "src": "/sized/works/02.AKL-lightbox-828.webp",
        "avif": "/sized/works/02.AKL-lightbox-828.avif",
        "width": 828,
        "height": 574
      },
      {
        "src": "/sized/works/02.AKL-lightbox-1280.webp",
        "avif": "/sized/works/02.AKL-lightbox-1280.avif",
        "width": 1024,
        "height": 710
      }
    ],
    "thumb": {
      "src": "/sized/works/02.AKL-thumb-144.webp",
      "avif": "/sized/works/02.AKL-thumb-144.avif",
      "width": 144,
      "height": 100
    }
  },
  "/works/IMG_9265.png": {
    "gallery": [
      {
        "src": "/sized/works/IMG_9265-gallery-480.webp",
        "avif": "/sized/works/IMG_9265-gallery-480.avif",
        "width": 480,
        "height": 372
      },
      {
        "src": "/sized/works/IMG_9265-gallery-640.webp",
        "avif": "/sized/works/IMG_9265-gallery-640.avif",
        "width": 640,
        "height": 496
      },
      {
        "src": "/sized/works/IMG_9265-gallery-828.webp",
        "avif": "/sized/works/IMG_9265-gallery-828.avif",
        "width": 828,
        "height": 642
      },
      {
        "src": "/sized/works/IMG_9265-gallery-1080.webp",
        "avif": "/sized/works/IMG_9265-gallery-1080.avif",
        "width": 1024,
        "height": 794
      }
    ],
    "lightbox": [
      {
        "src": "/sized/works/IMG_9265-lightbox-828.webp",
        "avif": "/sized/works/IMG_9265-lightbox-828.avif",
        "width": 828,
        "height": 642
      },
      {
        "src": "/sized/works/IMG_9265-lightbox-1280.webp",
        "avif": "/sized/works/IMG_9265-lightbox-1280.avif",
        "width": 1024,
        "height": 794
      }
    ],
    "thumb": {
      "src": "/sized/works/IMG_9265-thumb-144.webp",
      "avif": "/sized/works/IMG_9265-thumb-144.avif",
      "width": 144,
      "height": 112
    }
  },
  "/works/copper.png": {
    "gallery": [
      {
        "src": "/sized/works/copper-gallery-480.webp",
        "avif": "/sized/works/copper-gallery-480.avif",
        "width": 480,
        "height": 611
      },
      {
        "src": "/sized/works/copper-gallery-640.webp",
        "avif": "/sized/works/copper-gallery-640.avif",
        "width": 640,
        "height": 814
      },
      {
        "src": "/sized/works/copper-gallery-828.webp",
        "avif": "/sized/works/copper-gallery-828.avif",
        "width": 805,
        "height": 1024
      }
    ],
    "lightbox": [
      {
        "src": "/sized/works/copper-lightbox-828.webp",
        "avif": "/sized/works/copper-lightbox-828.avif",
        "width": 651,
        "height": 828
      },
      {
        "src": "/sized/works/copper-lightbox-1280.webp",
        "avif": "/sized/works/copper-lightbox-1280.avif",
        "width": 805,
        "height": 1024
      }
    ],
    "thumb": {
      "src": "/sized/works/copper-thumb-144.webp",
      "avif": "/sized/works/copper-thumb-144.avif",
      "width": 144,
      "height": 183
    }
  },
  "/works/untitled-2026.png": {
    "gallery": [
      {
        "src": "/sized/works/untitled-2026-gallery-480.webp",
        "avif": "/sized/works/untitled-2026-gallery-480.avif",
        "width": 480,
        "height": 363
      },
      {
        "src": "/sized/works/untitled-2026-gallery-640.webp",
        "avif": "/sized/works/untitled-2026-gallery-640.avif",
        "width": 640,
        "height": 484
      },
      {
        "src": "/sized/works/untitled-2026-gallery-828.webp",
        "avif": "/sized/works/untitled-2026-gallery-828.avif",
        "width": 828,
        "height": 626
      },
      {
        "src": "/sized/works/untitled-2026-gallery-1080.webp",
        "avif": "/sized/works/untitled-2026-gallery-1080.avif",
        "width": 1024,
        "height": 774
      }
    ],
    "lightbox": [
      {
        "src": "/sized/works/untitled-2026-lightbox-828.webp",
        "avif": "/sized/works/untitled-2026-lightbox-828.avif",
        "width": 828,
        "height": 626
      },
      {
        "src": "/sized/works/untitled-2026-lightbox-1280.webp",
        "avif": "/sized/works/untitled-2026-lightbox-1280.avif",
        "width": 1024,
        "height": 774
      }
    ],
    "thumb": {
      "src": "/sized/works/untitled-2026-thumb-144.webp",
      "avif": "/sized/works/untitled-2026-thumb-144.avif",
      "width": 144,
      "height": 109
    }
  },
  "/works/untitled-grid-2026.png": {
    "gallery": [
      {
        "src": "/sized/works/untitled-grid-2026-gallery-480.webp",
        "avif": "/sized/works/untitled-grid-2026-gallery-480.avif",
        "width": 480,
        "height": 360
      },
      {
        "src": "/sized/works/untitled-grid-2026-gallery-640.webp",
        "avif": "/sized/works/untitled-grid-2026-gallery-640.avif",
        "width": 640,
        "height": 480
      },
      {
        "src": "/sized/works/untitled-grid-2026-gallery-828.webp",
        "avif": "/sized/works/untitled-grid-2026-gallery-828.avif",
        "width": 828,
        "height": 621
      },
      {
        "src": "/sized/works/untitled-grid-2026-gallery-1080.webp",
        "avif": "/sized/works/untitled-grid-2026-gallery-1080.avif",
        "width": 1024,
        "height": 768
      }
    ],
    "lightbox": [
      {
        "src": "/sized/works/untitled-grid-2026-lightbox-828.webp",
        "avif": "/sized/works/untitled-grid-2026-lightbox-828.avif",
        "width": 828,
        "height": 621
      },
      {
        "src": "/sized/works/untitled-grid-2026-lightbox-1280.webp",
        "avif": "/sized/works/untitled-grid-2026-lightbox-1280.avif",
        "width": 1024,
        "height": 768
      }
    ],
    "thumb": {
      "src": "/sized/works/untitled-grid-2026-thumb-144.webp",
      "avif": "/sized/works/untitled-grid-2026-thumb-144.avif",
      "width": 144,
      "height": 108
    }
  },
  "/works/03.AKL.png": {
    "gallery": [
      {
        "src": "/sized/works/03.AKL-gallery-480.webp",
        "avif": "/sized/works/03.AKL-gallery-480.avif",
        "width": 480,
        "height": 328
      },
      {
        "src": "/sized/works/03.AKL-gallery-640.webp",
        "avif": "/sized/works/03.AKL-gallery-640.avif",
        "width": 640,
        "height": 438
      },
      {
        "src": "/sized/works/03.AKL-gallery-828.webp",
        "avif": "/sized/works/03.AKL-gallery-828.avif",
        "width": 828,
        "height": 566
      },
      {
        "src": "/sized/works/03.AKL-gallery-1080.webp",
        "avif": "/sized/works/03.AKL-gallery-1080.avif",
        "width": 1024,
        "height": 700
      }
    ],
    "lightbox": [
      {
        "src": "/sized/works/03.AKL-lightbox-828.webp",
        "avif": "/sized/works/03.AKL-lightbox-828.avif",
        "width": 828,
        "height": 566
      },
      {
        "src": "/sized/works/03.AKL-lightbox-1280.webp",
        "avif": "/sized/works/03.AKL-lightbox-1280.avif",
        "width": 1024,
        "height": 700
      }
    ],
    "thumb": {
      "src": "/sized/works/03.AKL-thumb-144.webp",
      "avif": "/sized/works/03.AKL-thumb-144.avif",
      "width": 144,
      "height": 98
    }
  },
  "/works/DSCF3867.png": {
    "gallery": [
      {
        "src": "/sized/works/DSCF3867-gallery-480.webp",
        "avif": "/sized/works/DSCF3867-gallery-480.avif",
        "width": 480,
        "height": 320
      },
      {
        "src": "/sized/works/DSCF3867-gallery-640.webp",
        "avif": "/sized/works/DSCF3867-gallery-640.avif",
        "width": 640,
        "height": 426
      },
      {
        "src": "/sized/works/DSCF3867-gallery-828.webp",
        "avif": "/sized/works/DSCF3867-gallery-828.avif",
        "width": 828,
        "height": 551
      },
      {
        "src": "/sized/works/DSCF3867-gallery-1080.webp",
        "avif": "/sized/works/DSCF3867-gallery-1080.avif",
        "width": 1024,
        "height": 682
      }
    ],
    "lightbox": [
      {
        "src": "/sized/works/DSCF3867-lightbox-828.webp",
        "avif": "/sized/works/DSCF3867-lightbox-828.avif",
        "width": 828,
        "height": 551
      },
      {
        "src": "/sized/works/DSCF3867-lightbox-1280.webp",
        "avif": "/sized/works/DSCF3867-lightbox-1280.avif",
        "width": 1024,
        "height": 682
      }
    ],
    "thumb": {
      "src": "/sized/works/DSCF3867-thumb-144.webp",
      "avif": "/sized/works/DSCF3867-thumb-144.avif",
      "width": 144,
      "height": 96
    }
  },
  "/works/IMG_7396.jpg": {
    "gallery": [
      {
        "src": "/sized/works/IMG_7396-gallery-480.webp",
        "avif": "/sized/works/IMG_7396-gallery-480.avif",
        "width": 480,
        "height": 344
      },
      {
        "src": "/sized/works/IMG_7396-gallery-640.webp",
        "avif": "/sized/works/IMG_7396-gallery-640.avif",
        "width": 640,
        "height": 458
      },
      {
        "src": "/sized/works/IMG_7396-gallery-828.webp",
        "avif": "/sized/works/IMG_7396-gallery-828.avif",
        "width": 828,
        "height": 593
      },
      {
        "src": "/sized/works/IMG_7396-gallery-1080.webp",
        "avif": "/sized/works/IMG_7396-gallery-1080.avif",
        "width": 1080,
        "height": 773
      },
      {
        "src": "/sized/works/IMG_7396-gallery-1280.webp",
        "avif": "/sized/works/IMG_7396-gallery-1280.avif",
        "width": 1280,
        "height": 916
      },
      {
        "src": "/sized/works/IMG_7396-gallery-1536.webp",
        "avif": "/sized/works/IMG_7396-gallery-1536.avif",
        "width": 1536,
        "height": 1099
      }
    ],
    "lightbox": [
      {
        "src": "/sized/works/IMG_7396-lightbox-828.webp",
        "avif": "/sized/works/IMG_7396-lightbox-828.avif",
        "width": 828,
        "height": 593
      },
      {
        "src": "/sized/works/IMG_7396-lightbox-1280.webp",
        "avif": "/sized/works/IMG_7396-lightbox-1280.avif",
        "width": 1280,
        "height": 916
      },
      {
        "src": "/sized/works/IMG_7396-lightbox-2048.webp",
        "avif": "/sized/works/IMG_7396-lightbox-2048.avif",
        "width": 2048,
        "height": 1466
      }
    ],
    "thumb": {
      "src": "/sized/works/IMG_7396-thumb-144.webp",
      "avif": "/sized/works/IMG_7396-thumb-144.avif",
      "width": 144,
      "height": 103
    }
  },
  "/works/about-studio.jpg": {
    "gallery": [
      {
        "src": "/sized/works/about-studio-gallery-480.webp",
        "avif": "/sized/works/about-studio-gallery-480.avif",
        "width": 480,
        "height": 394
      },
      {
        "src": "/sized/works/about-studio-gallery-640.webp",
        "avif": "/sized/works/about-studio-gallery-640.avif",
        "width": 640,
        "height": 526
      },
      {
        "src": "/sized/works/about-studio-gallery-828.webp",
        "avif": "/sized/works/about-studio-gallery-828.avif",
        "width": 828,
        "height": 680
      },
      {
        "src": "/sized/works/about-studio-gallery-1080.webp",
        "avif": "/sized/works/about-studio-gallery-1080.avif",
        "width": 1024,
        "height": 841
      }
    ]
  },
  "/works/exhibition-installation.jpeg": {
    "gallery": [
      {
        "src": "/sized/works/exhibition-installation-gallery-480.webp",
        "avif": "/sized/works/exhibition-installation-gallery-480.avif",
        "width": 480,
        "height": 320
      },
      {
        "src": "/sized/works/exhibition-installation-gallery-640.webp",
        "avif": "/sized/works/exhibition-installation-gallery-640.avif",
        "width": 640,
        "height": 426
      },
      {
        "src": "/sized/works/exhibition-installation-gallery-828.webp",
        "avif": "/sized/works/exhibition-installation-gallery-828.avif",
        "width": 828,
        "height": 552
      },
      {
        "src": "/sized/works/exhibition-installation-gallery-1080.webp",
        "avif": "/sized/works/exhibition-installation-gallery-1080.avif",
        "width": 1080,
        "height": 720
      },
      {
        "src": "/sized/works/exhibition-installation-gallery-1280.webp",
        "avif": "/sized/works/exhibition-installation-gallery-1280.avif",
        "width": 1280,
        "height": 853
      }
    ]
  },
  "/works/exhibition-img-2901.jpg": {
    "gallery": [
      {
        "src": "/sized/works/exhibition-img-2901-gallery-480.webp",
        "avif": "/sized/works/exhibition-img-2901-gallery-480.avif",
        "width": 480,
        "height": 642
      },
      {
        "src": "/sized/works/exhibition-img-2901-gallery-640.webp",
        "avif": "/sized/works/exhibition-img-2901-gallery-640.avif",
        "width": 640,
        "height": 856
      },
      {
        "src": "/sized/works/exhibition-img-2901-gallery-828.webp",
        "avif": "/sized/works/exhibition-img-2901-gallery-828.avif",
        "width": 828,
        "height": 1107
      },
      {
        "src": "/sized/works/exhibition-img-2901-gallery-1080.webp",
        "avif": "/sized/works/exhibition-img-2901-gallery-1080.avif",
        "width": 1080,
        "height": 1444
      },
      {
        "src": "/sized/works/exhibition-img-2901-gallery-1280.webp",
        "avif": "/sized/works/exhibition-img-2901-gallery-1280.avif",
        "width": 1280,
        "height": 1711
      }
    ]
  },
  "/works/exhibition.jpg": {
    "gallery": [
      {
        "src": "/sized/works/exhibition-gallery-480.webp",
        "avif": "/sized/works/exhibition-gallery-480.avif",
        "width": 480,
        "height": 320
      },
      {
        "src": "/sized/works/exhibition-gallery-640.webp",
        "avif": "/sized/works/exhibition-gallery-640.avif",
        "width": 640,
        "height": 426
      },
      {
        "src": "/sized/works/exhibition-gallery-828.webp",
        "avif": "/sized/works/exhibition-gallery-828.avif",
        "width": 828,
        "height": 551
      },
      {
        "src": "/sized/works/exhibition-gallery-1080.webp",
        "avif": "/sized/works/exhibition-gallery-1080.avif",
        "width": 1024,
        "height": 682
      }
    ]
  },
  "/works/untitled-magenta-2026-full.jpg": {
    "lightbox": [
      {
        "src": "/sized/works/untitled-magenta-2026-full-lightbox-828.webp",
        "avif": "/sized/works/untitled-magenta-2026-full-lightbox-828.avif",
        "width": 828,
        "height": 624
      },
      {
        "src": "/sized/works/untitled-magenta-2026-full-lightbox-1280.webp",
        "avif": "/sized/works/untitled-magenta-2026-full-lightbox-1280.avif",
        "width": 1280,
        "height": 965
      },
      {
        "src": "/sized/works/untitled-magenta-2026-full-lightbox-2048.webp",
        "avif": "/sized/works/untitled-magenta-2026-full-lightbox-2048.avif",
        "width": 1800,
        "height": 1357
      }
    ]
  },
  "/works/untitled-umber-paper-2026-full.jpg": {
    "lightbox": [
      {
        "src": "/sized/works/untitled-umber-paper-2026-full-lightbox-828.webp",
        "avif": "/sized/works/untitled-umber-paper-2026-full-lightbox-828.avif",
        "width": 828,
        "height": 665
      },
      {
        "src": "/sized/works/untitled-umber-paper-2026-full-lightbox-1280.webp",
        "avif": "/sized/works/untitled-umber-paper-2026-full-lightbox-1280.avif",
        "width": 1280,
        "height": 1028
      },
      {
        "src": "/sized/works/untitled-umber-paper-2026-full-lightbox-2048.webp",
        "avif": "/sized/works/untitled-umber-paper-2026-full-lightbox-2048.avif",
        "width": 1800,
        "height": 1445
      }
    ]
  },
  "/works/untitled-plum-grid-2026-full.jpg": {
    "lightbox": [
      {
        "src": "/sized/works/untitled-plum-grid-2026-full-lightbox-828.webp",
        "avif": "/sized/works/untitled-plum-grid-2026-full-lightbox-828.avif",
        "width": 828,
        "height": 658
      },
      {
        "src": "/sized/works/untitled-plum-grid-2026-full-lightbox-1280.webp",
        "avif": "/sized/works/untitled-plum-grid-2026-full-lightbox-1280.avif",
        "width": 1280,
        "height": 1018
      },
      {
        "src": "/sized/works/untitled-plum-grid-2026-full-lightbox-2048.webp",
        "avif": "/sized/works/untitled-plum-grid-2026-full-lightbox-2048.avif",
        "width": 1800,
        "height": 1431
      }
    ]
  },
  "/works/untitled-canvas-2026-full.jpg": {
    "lightbox": [
      {
        "src": "/sized/works/untitled-canvas-2026-full-lightbox-828.webp",
        "avif": "/sized/works/untitled-canvas-2026-full-lightbox-828.avif",
        "width": 828,
        "height": 621
      },
      {
        "src": "/sized/works/untitled-canvas-2026-full-lightbox-1280.webp",
        "avif": "/sized/works/untitled-canvas-2026-full-lightbox-1280.avif",
        "width": 1280,
        "height": 960
      },
      {
        "src": "/sized/works/untitled-canvas-2026-full-lightbox-2048.webp",
        "avif": "/sized/works/untitled-canvas-2026-full-lightbox-2048.avif",
        "width": 1800,
        "height": 1350
      }
    ]
  },
  "/press/niche-there-will-be-blood.jpg": {
    "press": [
      {
        "src": "/sized/press/niche-there-will-be-blood-press-320.webp",
        "avif": "/sized/press/niche-there-will-be-blood-press-320.avif",
        "width": 320,
        "height": 320
      },
      {
        "src": "/sized/press/niche-there-will-be-blood-press-480.webp",
        "avif": "/sized/press/niche-there-will-be-blood-press-480.avif",
        "width": 480,
        "height": 480
      },
      {
        "src": "/sized/press/niche-there-will-be-blood-press-640.webp",
        "avif": "/sized/press/niche-there-will-be-blood-press-640.avif",
        "width": 640,
        "height": 640
      },
      {
        "src": "/sized/press/niche-there-will-be-blood-press-828.webp",
        "avif": "/sized/press/niche-there-will-be-blood-press-828.avif",
        "width": 828,
        "height": 828
      }
    ]
  }
};

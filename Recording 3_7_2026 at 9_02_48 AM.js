import url from 'url';
import { createRunner } from '@puppeteer/replay';

export async function run(extension) {
        const runner = await createRunner(extension);

        await runner.runBeforeAllSteps();

        await runner.runStep({
                type: 'setViewport',
                width: 1365,
                height: 958,
                deviceScaleFactor: 1,
                isMobile: false,
                hasTouch: false,
                isLandscape: false
        });
        await runner.runStep({
                type: 'navigate',
                url: 'https://neverlandspace.com/',
                assertedEvents: [
                        {
                                type: 'navigation',
                                url: 'https://neverlandspace.com/',
                                title: 'Neverland Space'
                        }
                ]
        });
        await runner.runStep({
                type: 'navigate',
                url: 'https://neverlandspace.com/mitch-posada-databending-portraits',
                assertedEvents: [
                        {
                                type: 'navigation',
                                url: 'https://neverlandspace.com/mitch-posada-databending-portraits',
                                title: 'Databending Portraits by Mitch Posada on Neverland Space'
                        }
                ]
        });
        await runner.runStep({
                type: 'navigate',
                url: 'https://neverlandspace.com/',
                assertedEvents: [
                        {
                                type: 'navigation',
                                url: 'https://neverlandspace.com/',
                                title: 'Neverland Space'
                        }
                ]
        });
        await runner.runStep({
                type: 'navigate',
                url: 'https://neverlandspace.com/mitch-posada-databending-portraits',
                assertedEvents: [
                        {
                                type: 'navigation',
                                url: 'https://neverlandspace.com/mitch-posada-databending-portraits',
                                title: 'Databending Portraits by Mitch Posada on Neverland Space'
                        }
                ]
        });
        await runner.runStep({
                type: 'navigate',
                url: 'https://neverlandspace.com/',
                assertedEvents: [
                        {
                                type: 'navigation',
                                url: 'https://neverlandspace.com/',
                                title: 'Neverland Space'
                        }
                ]
        });
        await runner.runStep({
                type: 'click',
                target: 'main',
                selectors: [
                        [
                                'a:nth-of-type(1) > div.exhibitions-image > div'
                        ],
                        [
                                'xpath//html/body/div[2]/article/div/a[1]/div[1]/div'
                        ],
                        [
                                'pierce/a:nth-of-type(1) > div.exhibitions-image > div'
                        ]
                ],
                offsetY: 259,
                offsetX: 448.9995346069336,
                assertedEvents: [
                        {
                                type: 'navigation',
                                url: 'https://neverlandspace.com/mattie-hillock-archive',
                                title: ''
                        }
                ]
        });
        await runner.runStep({
                type: 'click',
                target: 'main',
                selectors: [
                        [
                                'aria/ENTER EXHIBITION'
                        ],
                        [
                                'div.content-wrap > div > a'
                        ],
                        [
                                'xpath//html/body/div[2]/div/a'
                        ],
                        [
                                'pierce/div.content-wrap > div > a'
                        ],
                        [
                                'text/Enter Exhibition'
                        ]
                ],
                offsetY: 25,
                offsetX: 109,
        });
        await runner.runStep({
                type: 'click',
                target: 'main',
                selectors: [
                        [
                                'a.next'
                        ],
                        [
                                'xpath//html/body/div[2]/div/a[2]'
                        ],
                        [
                                'pierce/a.next'
                        ]
                ],
                offsetY: 499,
                offsetX: 47,
        });
        await runner.runStep({
                type: 'click',
                target: 'main',
                selectors: [
                        [
                                'a.next'
                        ],
                        [
                                'xpath//html/body/div[2]/div/a[2]'
                        ],
                        [
                                'pierce/a.next'
                        ]
                ],
                offsetY: 494,
                offsetX: 37,
        });
        await runner.runStep({
                type: 'click',
                target: 'main',
                selectors: [
                        [
                                'a.next'
                        ],
                        [
                                'xpath//html/body/div[2]/div/a[2]'
                        ],
                        [
                                'pierce/a.next'
                        ]
                ],
                offsetY: 474,
                offsetX: 42,
        });
        await runner.runStep({
                type: 'click',
                target: 'main',
                selectors: [
                        [
                                'a.next'
                        ],
                        [
                                'xpath//html/body/div[2]/div/a[2]'
                        ],
                        [
                                'pierce/a.next'
                        ]
                ],
                offsetY: 492,
                offsetX: 37,
        });
        await runner.runStep({
                type: 'click',
                target: 'main',
                selectors: [
                        [
                                'a.next'
                        ],
                        [
                                'xpath//html/body/div[2]/div/a[2]'
                        ],
                        [
                                'pierce/a.next'
                        ]
                ],
                offsetY: 476,
                offsetX: 42,
        });
        await runner.runStep({
                type: 'click',
                target: 'main',
                selectors: [
                        [
                                'a.next'
                        ],
                        [
                                'xpath//html/body/div[2]/div/a[2]'
                        ],
                        [
                                'pierce/a.next'
                        ]
                ],
                offsetY: 489,
                offsetX: 34,
        });
        await runner.runStep({
                type: 'click',
                target: 'main',
                selectors: [
                        [
                                'a.next'
                        ],
                        [
                                'xpath//html/body/div[2]/div/a[2]'
                        ],
                        [
                                'pierce/a.next'
                        ]
                ],
                offsetY: 468,
                offsetX: 60,
        });
        await runner.runStep({
                type: 'click',
                target: 'main',
                selectors: [
                        [
                                'a.next'
                        ],
                        [
                                'xpath//html/body/div[2]/div/a[2]'
                        ],
                        [
                                'pierce/a.next'
                        ]
                ],
                offsetY: 468,
                offsetX: 60,
        });
        await runner.runStep({
                type: 'click',
                target: 'main',
                selectors: [
                        [
                                'a.exhibitions__item--2 > div'
                        ],
                        [
                                'xpath//html/body/div[2]/div/div[3]/a[5]/div'
                        ],
                        [
                                'pierce/a.exhibitions__item--2 > div'
                        ]
                ],
                offsetY: 142.265625,
                offsetX: 147.0625,
        });
        await runner.runStep({
                type: 'navigate',
                url: 'https://neverlandspace.com/mattie-hillock-archive',
                assertedEvents: [
                        {
                                type: 'navigation',
                                url: 'https://neverlandspace.com/mattie-hillock-archive',
                                title: 'Never Say Never by Mattie Hillock on Neverland Space'
                        }
                ]
        });
        await runner.runStep({
                type: 'click',
                target: 'main',
                selectors: [
                        [
                                'aria/EXHIBITIONS'
                        ],
                        [
                                'li:nth-of-type(1) > a'
                        ],
                        [
                                'xpath//html/body/div[2]/div/nav/ul/li[1]/a'
                        ],
                        [
                                'pierce/li:nth-of-type(1) > a'
                        ],
                        [
                                'text/Exhibitions'
                        ]
                ],
                offsetY: 0,
                offsetX: 38.984375,
                assertedEvents: [
                        {
                                type: 'navigation',
                                url: 'https://neverlandspace.com/',
                                title: ''
                        }
                ]
        });
        await runner.runStep({
                type: 'click',
                target: 'main',
                selectors: [
                        [
                                'a:nth-of-type(5) > div.exhibitions-image > div'
                        ],
                        [
                                'xpath//html/body/div[2]/article/div/a[5]/div[1]/div'
                        ],
                        [
                                'pierce/a:nth-of-type(5) > div.exhibitions-image > div'
                        ]
                ],
                offsetY: 172.6875,
                offsetX: 348,
                assertedEvents: [
                        {
                                type: 'navigation',
                                url: 'https://neverlandspace.com/rachael-archibald-control',
                                title: ''
                        }
                ]
        });
        await runner.runStep({
                type: 'click',
                target: 'main',
                selectors: [
                        [
                                'div.content-wrap > div'
                        ],
                        [
                                'xpath//html/body/div[2]/div'
                        ],
                        [
                                'pierce/div.content-wrap > div'
                        ]
                ],
                offsetY: 868,
                offsetX: 1153,
        });
        await runner.runStep({
                type: 'click',
                target: 'main',
                selectors: [
                        [
                                'aria/ENTER EXHIBITION'
                        ],
                        [
                                'div.content-wrap > div > a'
                        ],
                        [
                                'xpath//html/body/div[2]/div/a'
                        ],
                        [
                                'pierce/div.content-wrap > div > a'
                        ],
                        [
                                'text/Enter Exhibition'
                        ]
                ],
                offsetY: 22,
                offsetX: 89,
        });
        await runner.runStep({
                type: 'click',
                target: 'main',
                selectors: [
                        [
                                'a.next'
                        ],
                        [
                                'xpath//html/body/div[2]/div/a[2]'
                        ],
                        [
                                'pierce/a.next'
                        ]
                ],
                offsetY: 489,
                offsetX: 45,
        });
        await runner.runStep({
                type: 'click',
                target: 'main',
                selectors: [
                        [
                                'a.next'
                        ],
                        [
                                'xpath//html/body/div[2]/div/a[2]'
                        ],
                        [
                                'pierce/a.next'
                        ]
                ],
                offsetY: 489,
                offsetX: 45,
        });
        await runner.runStep({
                type: 'click',
                target: 'main',
                selectors: [
                        [
                                'a.next'
                        ],
                        [
                                'xpath//html/body/div[2]/div/a[2]'
                        ],
                        [
                                'pierce/a.next'
                        ]
                ],
                offsetY: 489,
                offsetX: 45,
        });
        await runner.runStep({
                type: 'click',
                target: 'main',
                selectors: [
                        [
                                'a.next'
                        ],
                        [
                                'xpath//html/body/div[2]/div/a[2]'
                        ],
                        [
                                'pierce/a.next'
                        ]
                ],
                offsetY: 471,
                offsetX: 37,
        });
        await runner.runStep({
                type: 'click',
                target: 'main',
                selectors: [
                        [
                                'a.next'
                        ],
                        [
                                'xpath//html/body/div[2]/div/a[2]'
                        ],
                        [
                                'pierce/a.next'
                        ]
                ],
                offsetY: 471,
                offsetX: 37,
        });
        await runner.runStep({
                type: 'click',
                target: 'main',
                selectors: [
                        [
                                'a.next'
                        ],
                        [
                                'xpath//html/body/div[2]/div/a[2]'
                        ],
                        [
                                'pierce/a.next'
                        ]
                ],
                offsetY: 449,
                offsetX: 53,
                deviceType: 'touch',
        });
        await runner.runStep({
                type: 'click',
                target: 'main',
                selectors: [
                        [
                                'a.exhibitions__item--0 > div'
                        ],
                        [
                                'xpath//html/body/div[2]/div/div[3]/a[3]/div'
                        ],
                        [
                                'pierce/a.exhibitions__item--0 > div'
                        ]
                ],
                offsetY: 165.90625,
                offsetX: 94,
                deviceType: 'touch',
        });
        await runner.runStep({
                type: 'navigate',
                url: 'https://neverlandspace.com/rachael-archibald-control',
                assertedEvents: [
                        {
                                type: 'navigation',
                                url: 'https://neverlandspace.com/rachael-archibald-control',
                                title: 'Control by Rachael Archibald on Neverland Space'
                        }
                ]
        });
        await runner.runStep({
                type: 'click',
                target: 'main',
                selectors: [
                        [
                                'aria/ENTER EXHIBITION'
                        ],
                        [
                                'div.content-wrap > div > a'
                        ],
                        [
                                'xpath//html/body/div[2]/div/a'
                        ],
                        [
                                'pierce/div.content-wrap > div > a'
                        ],
                        [
                                'text/Enter Exhibition'
                        ]
                ],
                offsetY: 38.546875,
                offsetX: 109,
                deviceType: 'touch',
        });
        await runner.runStep({
                type: 'click',
                target: 'main',
                selectors: [
                        [
                                'a.next'
                        ],
                        [
                                'xpath//html/body/div[2]/div/a[2]'
                        ],
                        [
                                'pierce/a.next'
                        ]
                ],
                offsetY: 446,
                offsetX: 34,
                deviceType: 'touch',
        });
        await runner.runStep({
                type: 'click',
                target: 'main',
                selectors: [
                        [
                                'a.prev'
                        ],
                        [
                                'xpath//html/body/div[2]/div/a[1]'
                        ],
                        [
                                'pierce/a.prev'
                        ]
                ],
                offsetY: 50,
                offsetX: 45,
                deviceType: 'touch',
        });
        await runner.runStep({
                type: 'click',
                target: 'main',
                selectors: [
                        [
                                'aria/[role="image"]',
                                'aria/[role="graphics-symbol"]'
                        ],
                        [
                                'div.nav path'
                        ],
                        [
                                'xpath///*[@id="nav__logo__letter"]'
                        ],
                        [
                                'pierce/div.nav path'
                        ]
                ],
                offsetY: 20.07200050354004,
                offsetX: 13.011999130249023,
                deviceType: 'touch',
                assertedEvents: [
                        {
                                type: 'navigation',
                                url: 'https://neverlandspace.com/',
                                title: ''
                        }
                ]
        });
        await runner.runStep({
                type: 'click',
                target: 'main',
                selectors: [
                        [
                                'aria/PROCEED ANYWAY'
                        ],
                        [
                                'div.mobile-alert > a'
                        ],
                        [
                                'xpath//html/body/div[1]/a'
                        ],
                        [
                                'pierce/div.mobile-alert > a'
                        ],
                        [
                                'text/Proceed anyway'
                        ]
                ],
                offsetY: 34,
                offsetX: 63.859375,
                deviceType: 'touch',
        });
        await runner.runStep({
                type: 'click',
                target: 'main',
                selectors: [
                        [
                                'a:nth-of-type(1) > div.exhibitions-image > div'
                        ],
                        [
                                'xpath//html/body/div[2]/article/div/a[1]/div[1]/div'
                        ],
                        [
                                'pierce/a:nth-of-type(1) > div.exhibitions-image > div'
                        ]
                ],
                offsetY: 94.1875,
                offsetX: 149,
                deviceType: 'touch',
                assertedEvents: [
                        {
                                type: 'navigation',
                                url: 'https://neverlandspace.com/mattie-hillock-archive',
                                title: ''
                        }
                ]
        });
        await runner.runStep({
                type: 'click',
                target: 'main',
                selectors: [
                        [
                                'aria/ENTER EXHIBITION'
                        ],
                        [
                                'div.content-wrap > div > a'
                        ],
                        [
                                'xpath//html/body/div[2]/div/a'
                        ],
                        [
                                'pierce/div.content-wrap > div > a'
                        ],
                        [
                                'text/Enter Exhibition'
                        ]
                ],
                offsetY: 22.546875,
                offsetX: 207,
                deviceType: 'touch',
        });
        await runner.runStep({
                type: 'click',
                target: 'main',
                selectors: [
                        [
                                'div.is-active > img'
                        ],
                        [
                                'xpath//html/body/div[2]/div/div[4]/div/div/div[1]/img'
                        ],
                        [
                                'pierce/div.is-active > img'
                        ]
                ],
                offsetY: 324.5062255859375,
                offsetX: 303.6930465698242,
                deviceType: 'touch',
        });
        await runner.runStep({
                type: 'click',
                target: 'main',
                selectors: [
                        [
                                'a.next'
                        ],
                        [
                                'xpath//html/body/div[2]/div/a[2]'
                        ],
                        [
                                'pierce/a.next'
                        ]
                ],
                offsetY: 448,
                offsetX: 42,
                deviceType: 'touch',
        });
        await runner.runStep({
                type: 'click',
                target: 'main',
                selectors: [
                        [
                                'div.is-active > img'
                        ],
                        [
                                'xpath//html/body/div[2]/div/div[4]/div/div/div[2]/img'
                        ],
                        [
                                'pierce/div.is-active > img'
                        ]
                ],
                offsetY: 285.60269927978516,
                offsetX: 213.8712478876114,
                deviceType: 'touch',
        });
        await runner.runStep({
                type: 'click',
                target: 'main',
                selectors: [
                        [
                                'div.is-active > img'
                        ],
                        [
                                'xpath//html/body/div[2]/div/div[4]/div/div/div[2]/img'
                        ],
                        [
                                'pierce/div.is-active > img'
                        ]
                ],
                offsetY: 284.9932632446289,
                offsetX: 214.29991006851196,
                deviceType: 'touch',
        });
        await runner.runStep({
                type: 'click',
                target: 'main',
                selectors: [
                        [
                                'a.next'
                        ],
                        [
                                'xpath//html/body/div[2]/div/a[2]'
                        ],
                        [
                                'pierce/a.next'
                        ]
                ],
                offsetY: 453,
                offsetX: 44,
                deviceType: 'touch',
        });
        await runner.runStep({
                type: 'click',
                target: 'main',
                selectors: [
                        [
                                'a.next'
                        ],
                        [
                                'xpath//html/body/div[2]/div/a[2]'
                        ],
                        [
                                'pierce/a.next'
                        ]
                ],
                offsetY: 452,
                offsetX: 43,
                deviceType: 'touch',
        });
        await runner.runStep({
                type: 'click',
                target: 'main',
                selectors: [
                        [
                                'a.next'
                        ],
                        [
                                'xpath//html/body/div[2]/div/a[2]'
                        ],
                        [
                                'pierce/a.next'
                        ]
                ],
                offsetY: 452,
                offsetX: 43,
                deviceType: 'touch',
        });
        await runner.runStep({
                type: 'click',
                target: 'main',
                selectors: [
                        [
                                'a.next'
                        ],
                        [
                                'xpath//html/body/div[2]/div/a[2]'
                        ],
                        [
                                'pierce/a.next'
                        ]
                ],
                offsetY: 452,
                offsetX: 43,
                deviceType: 'touch',
        });
        await runner.runStep({
                type: 'click',
                target: 'main',
                selectors: [
                        [
                                'a.next'
                        ],
                        [
                                'xpath//html/body/div[2]/div/a[2]'
                        ],
                        [
                                'pierce/a.next'
                        ]
                ],
                offsetY: 440,
                offsetX: 11,
                deviceType: 'touch',
        });
        await runner.runStep({
                type: 'click',
                target: 'main',
                selectors: [
                        [
                                'a.prev'
                        ],
                        [
                                'xpath//html/body/div[2]/div/a[1]'
                        ],
                        [
                                'pierce/a.prev'
                        ]
                ],
                offsetY: 453,
                offsetX: 48,
                deviceType: 'touch',
        });
        await runner.runStep({
                type: 'click',
                target: 'main',
                selectors: [
                        [
                                'a.next'
                        ],
                        [
                                'xpath//html/body/div[2]/div/a[2]'
                        ],
                        [
                                'pierce/a.next'
                        ]
                ],
                offsetY: 276,
                offsetX: 7,
                deviceType: 'touch',
        });
        await runner.runStep({
                type: 'click',
                target: 'main',
                selectors: [
                        [
                                'a.prev'
                        ],
                        [
                                'xpath//html/body/div[2]/div/a[1]'
                        ],
                        [
                                'pierce/a.prev'
                        ]
                ],
                offsetY: 441,
                offsetX: 49,
                deviceType: 'touch',
        });
        await runner.runStep({
                type: 'click',
                target: 'main',
                selectors: [
                        [
                                'a.next'
                        ],
                        [
                                'xpath//html/body/div[2]/div/a[2]'
                        ],
                        [
                                'pierce/a.next'
                        ]
                ],
                offsetY: 444,
                offsetX: 47,
                deviceType: 'touch',
        });
        await runner.runStep({
                type: 'click',
                target: 'main',
                selectors: [
                        [
                                'a.next'
                        ],
                        [
                                'xpath//html/body/div[2]/div/a[2]'
                        ],
                        [
                                'pierce/a.next'
                        ]
                ],
                offsetY: 444,
                offsetX: 46,
                deviceType: 'touch',
        });
        await runner.runStep({
                type: 'click',
                target: 'main',
                selectors: [
                        [
                                'div.is-active > img'
                        ],
                        [
                                'xpath//html/body/div[2]/div/div[4]/div/div/div[8]/img'
                        ],
                        [
                                'pierce/div.is-active > img'
                        ]
                ],
                offsetY: 443.84566497802734,
                offsetX: 292.84448051452637,
                deviceType: 'touch',
        });
        await runner.runStep({
                type: 'click',
                target: 'main',
                selectors: [
                        [
                                'div.is-active > img'
                        ],
                        [
                                'xpath//html/body/div[2]/div/div[4]/div/div/div[8]/img'
                        ],
                        [
                                'pierce/div.is-active > img'
                        ]
                ],
                offsetY: 437.6756362915039,
                offsetX: 300.897723197937,
                deviceType: 'touch',
        });
        await runner.runStep({
                type: 'click',
                target: 'main',
                selectors: [
                        [
                                'div.is-active > img'
                        ],
                        [
                                'xpath//html/body/div[2]/div/div[4]/div/div/div[8]/img'
                        ],
                        [
                                'pierce/div.is-active > img'
                        ]
                ],
                offsetY: 238.3861541748047,
                offsetX: 256.95462226867676,
                deviceType: 'touch',
        });
        await runner.runStep({
                type: 'click',
                target: 'main',
                selectors: [
                        [
                                'a.prev'
                        ],
                        [
                                'xpath//html/body/div[2]/div/a[1]'
                        ],
                        [
                                'pierce/a.prev'
                        ]
                ],
                offsetY: 51,
                offsetX: 61,
                deviceType: 'touch',
        });
        await runner.runStep({
                type: 'click',
                target: 'main',
                selectors: [
                        [
                                'ul'
                        ],
                        [
                                'xpath//html/body/div[2]/div/div[1]/ul'
                        ],
                        [
                                'pierce/ul'
                        ],
                        [
                                "text/Bird's Eye\n "
                        ]
                ],
                offsetY: 6,
                offsetX: 58,
                deviceType: 'touch',
        });
        await runner.runStep({
                type: 'click',
                target: 'main',
                selectors: [
                        [
                                "aria/BIRD'S EYE"
                        ],
                        [
                                'li:nth-of-type(1) > a'
                        ],
                        [
                                'xpath//html/body/div[2]/div/div[1]/ul/li[1]/a'
                        ],
                        [
                                'pierce/li:nth-of-type(1) > a'
                        ],
                        [
                                "text/Bird's Eye"
                        ]
                ],
                offsetY: 6,
                offsetX: 45,
                deviceType: 'touch',
        });
        await runner.runStep({
                type: 'click',
                target: 'main',
                selectors: [
                        [
                                'div.is-highlighted > div'
                        ],
                        [
                                'xpath//html/body/div[2]/div/div[4]/div/div/div[5]/div'
                        ],
                        [
                                'pierce/div.is-highlighted > div'
                        ]
                ],
                offsetY: 96.55096435546875,
                offsetX: 19.2449951171875,
        });
        await runner.runStep({
                type: 'click',
                target: 'main',
                selectors: [
                        [
                                'ul'
                        ],
                        [
                                'xpath//html/body/div[2]/div/div[1]/ul'
                        ],
                        [
                                'pierce/ul'
                        ],
                        [
                                "text/Bird's Eye\n "
                        ]
                ],
                offsetY: 6,
                offsetX: 85,
        });
        await runner.runStep({
                type: 'click',
                target: 'main',
                selectors: [
                        [
                                'ul'
                        ],
                        [
                                'xpath//html/body/div[2]/div/div[1]/ul'
                        ],
                        [
                                'pierce/ul'
                        ],
                        [
                                "text/Bird's Eye\n "
                        ]
                ],
                offsetY: 6,
                offsetX: 74,
        });
        await runner.runStep({
                type: 'click',
                target: 'main',
                selectors: [
                        [
                                'ul'
                        ],
                        [
                                'xpath//html/body/div[2]/div/div[1]/ul'
                        ],
                        [
                                'pierce/ul'
                        ],
                        [
                                "text/Bird's Eye\n "
                        ]
                ],
                offsetY: 6,
                offsetX: 58,
        });
        await runner.runStep({
                type: 'click',
                target: 'main',
                selectors: [
                        [
                                "aria/BIRD'S EYE"
                        ],
                        [
                                'li:nth-of-type(1) > a'
                        ],
                        [
                                'xpath//html/body/div[2]/div/div[1]/ul/li[1]/a'
                        ],
                        [
                                'pierce/li:nth-of-type(1) > a'
                        ],
                        [
                                "text/Bird's Eye"
                        ]
                ],
                offsetY: 6,
                offsetX: 34,
        });
        await runner.runStep({
                type: 'click',
                target: 'main',
                selectors: [
                        [
                                'ul'
                        ],
                        [
                                'xpath//html/body/div[2]/div/div[1]/ul'
                        ],
                        [
                                'pierce/ul'
                        ],
                        [
                                "text/Bird's Eye\n "
                        ]
                ],
                offsetY: 1,
                offsetX: 122,
        });
        await runner.runStep({
                type: 'click',
                target: 'main',
                selectors: [
                        [
                                'aria/EXIT'
                        ],
                        [
                                'li:nth-of-type(2) > a'
                        ],
                        [
                                'xpath//html/body/div[2]/div/div[1]/ul/li[2]/a'
                        ],
                        [
                                'pierce/li:nth-of-type(2) > a'
                        ]
                ],
                offsetY: 9,
                offsetX: 13.203125,
                assertedEvents: [
                        {
                                type: 'navigation',
                                url: 'https://neverlandspace.com/',
                                title: ''
                        }
                ]
        });
        await runner.runStep({
                type: 'click',
                target: 'main',
                selectors: [
                        [
                                'img'
                        ],
                        [
                                'xpath//html/body/div[2]/div/a/img'
                        ],
                        [
                                'pierce/img'
                        ]
                ],
                offsetY: 18,
                offsetX: 188.25,
                assertedEvents: [
                        {
                                type: 'navigation',
                                url: 'https://neverlandspace.com/',
                                title: ''
                        }
                ]
        });
        await runner.runStep({
                type: 'click',
                target: 'main',
                selectors: [
                        [
                                'aria/EXHIBITIONS'
                        ],
                        [
                                'li:nth-of-type(1) > a'
                        ],
                        [
                                'xpath//html/body/div[2]/nav/ul/li[1]/a'
                        ],
                        [
                                'pierce/li:nth-of-type(1) > a'
                        ],
                        [
                                'text/Exhibitions'
                        ]
                ],
                offsetY: 12,
                offsetX: 31.984375,
                assertedEvents: [
                        {
                                type: 'navigation',
                                url: 'https://neverlandspace.com/',
                                title: ''
                        }
                ]
        });
        await runner.runStep({
                type: 'click',
                target: 'main',
                selectors: [
                        [
                                'a:nth-of-type(17) > div.exhibitions-image > div'
                        ],
                        [
                                'xpath//html/body/div[2]/article/div/a[17]/div[1]/div'
                        ],
                        [
                                'pierce/a:nth-of-type(17) > div.exhibitions-image > div'
                        ]
                ],
                offsetY: 158.703125,
                offsetX: 464,
                duration: 950.8000000119209,
                assertedEvents: [
                        {
                                type: 'navigation',
                                url: 'https://neverlandspace.com/adam-ferriss-unordered-switch',
                                title: ''
                        }
                ]
        });
        await runner.runStep({
                type: 'click',
                target: 'main',
                selectors: [
                        [
                                'div.homewrap__content'
                        ],
                        [
                                'xpath//html/body/div[2]/div/div/div[2]'
                        ],
                        [
                                'pierce/div.homewrap__content'
                        ]
                ],
                offsetY: 880,
                offsetX: 1152,
        });
        await runner.runStep({
                type: 'click',
                target: 'main',
                selectors: [
                        [
                                'aria/ENTER EXHIBITION'
                        ],
                        [
                                'div.content-wrap > div > a'
                        ],
                        [
                                'xpath//html/body/div[2]/div/a'
                        ],
                        [
                                'pierce/div.content-wrap > div > a'
                        ],
                        [
                                'text/Enter Exhibition'
                        ]
                ],
                offsetY: 31,
                offsetX: 117,
        });
        await runner.runStep({
                type: 'click',
                target: 'main',
                selectors: [
                        [
                                'a.next'
                        ],
                        [
                                'xpath//html/body/div[2]/div/a[2]'
                        ],
                        [
                                'pierce/a.next'
                        ]
                ],
                offsetY: 498,
                offsetX: 38,
        });
        await runner.runStep({
                type: 'click',
                target: 'main',
                selectors: [
                        [
                                'a.next'
                        ],
                        [
                                'xpath//html/body/div[2]/div/a[2]'
                        ],
                        [
                                'pierce/a.next'
                        ]
                ],
                offsetY: 498,
                offsetX: 38,
        });
        await runner.runStep({
                type: 'click',
                target: 'main',
                selectors: [
                        [
                                'a.next'
                        ],
                        [
                                'xpath//html/body/div[2]/div/a[2]'
                        ],
                        [
                                'pierce/a.next'
                        ]
                ],
                offsetY: 498,
                offsetX: 38,
        });
        await runner.runStep({
                type: 'click',
                target: 'main',
                selectors: [
                        [
                                'a.next'
                        ],
                        [
                                'xpath//html/body/div[2]/div/a[2]'
                        ],
                        [
                                'pierce/a.next'
                        ]
                ],
                offsetY: 492,
                offsetX: 42,
        });
        await runner.runStep({
                type: 'click',
                target: 'main',
                selectors: [
                        [
                                'a.next'
                        ],
                        [
                                'xpath//html/body/div[2]/div/a[2]'
                        ],
                        [
                                'pierce/a.next'
                        ]
                ],
                offsetY: 492,
                offsetX: 42,
        });
        await runner.runStep({
                type: 'click',
                target: 'main',
                selectors: [
                        [
                                'a.next'
                        ],
                        [
                                'xpath//html/body/div[2]/div/a[2]'
                        ],
                        [
                                'pierce/a.next'
                        ]
                ],
                offsetY: 492,
                offsetX: 42,
                duration: 809.6000000238419,
        });
        await runner.runStep({
                type: 'click',
                target: 'main',
                selectors: [
                        [
                                'a.next'
                        ],
                        [
                                'xpath//html/body/div[2]/div/a[2]'
                        ],
                        [
                                'pierce/a.next'
                        ]
                ],
                offsetY: 492,
                offsetX: 42,
        });
        await runner.runStep({
                type: 'click',
                target: 'main',
                selectors: [
                        [
                                'a.next'
                        ],
                        [
                                'xpath//html/body/div[2]/div/a[2]'
                        ],
                        [
                                'pierce/a.next'
                        ]
                ],
                offsetY: 492,
                offsetX: 42,
        });
        await runner.runStep({
                type: 'click',
                target: 'main',
                selectors: [
                        [
                                'a.next'
                        ],
                        [
                                'xpath//html/body/div[2]/div/a[2]'
                        ],
                        [
                                'pierce/a.next'
                        ]
                ],
                offsetY: 492,
                offsetX: 42,
        });
        await runner.runStep({
                type: 'click',
                target: 'main',
                selectors: [
                        [
                                'a.next'
                        ],
                        [
                                'xpath//html/body/div[2]/div/a[2]'
                        ],
                        [
                                'pierce/a.next'
                        ]
                ],
                offsetY: 492,
                offsetX: 42,
        });
        await runner.runStep({
                type: 'click',
                target: 'main',
                selectors: [
                        [
                                'aria/AGAIN'
                        ],
                        [
                                'a.js-rewind'
                        ],
                        [
                                'xpath//html/body/div[2]/div/div[3]/div[1]/a[1]'
                        ],
                        [
                                'pierce/a.js-rewind'
                        ],
                        [
                                'text/Again'
                        ]
                ],
                offsetY: 13,
                offsetX: 64,
        });
        await runner.runStep({
                type: 'click',
                target: 'main',
                selectors: [
                        [
                                'li:nth-of-type(1)'
                        ],
                        [
                                'xpath//html/body/div[2]/div/div[1]/ul/li[1]'
                        ],
                        [
                                'pierce/li:nth-of-type(1)'
                        ]
                ],
                offsetY: 3,
                offsetX: 58,
        });
        await runner.runStep({
                type: 'click',
                target: 'main',
                selectors: [
                        [
                                "aria/BIRD'S EYE"
                        ],
                        [
                                'li:nth-of-type(1) > a'
                        ],
                        [
                                'xpath//html/body/div[2]/div/div[1]/ul/li[1]/a'
                        ],
                        [
                                'pierce/li:nth-of-type(1) > a'
                        ],
                        [
                                "text/Bird's Eye"
                        ]
                ],
                offsetY: 3,
                offsetX: 36,
        });

        await runner.runAfterAllSteps();
}

if (process && import.meta.url === url.pathToFileURL(process.argv[1]).href) {
        run()
}

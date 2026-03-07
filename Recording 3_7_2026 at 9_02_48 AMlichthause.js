const fs = require('fs');
const puppeteer = require('puppeteer'); // v23.0.0 or later

(async () => {
        const browser = await puppeteer.launch();
        const page = await browser.newPage();
        const timeout = 5000;
        page.setDefaultTimeout(timeout);

        const lhApi = await import('lighthouse'); // v10.0.0 or later
        const flags = {
                screenEmulation: {
                        disabled: true
                }
        }
        const config = lhApi.desktopConfig;
        const lhFlow = await lhApi.startFlow(page, {name: 'Recording 3/7/2026 at 9:02:48 AM', config, flags});
        {
                const targetPage = page;
                await targetPage.setViewport({
                        width: 1365,
                        height: 958
                })
        }
        await lhFlow.startNavigation();
        {
                const targetPage = page;
                await targetPage.goto('https://neverlandspace.com/');
        }
        await lhFlow.endNavigation();
        await lhFlow.startNavigation();
        {
                const targetPage = page;
                await targetPage.goto('https://neverlandspace.com/mitch-posada-databending-portraits');
        }
        await lhFlow.endNavigation();
        await lhFlow.startNavigation();
        {
                const targetPage = page;
                await targetPage.goto('https://neverlandspace.com/');
        }
        await lhFlow.endNavigation();
        await lhFlow.startNavigation();
        {
                const targetPage = page;
                await targetPage.goto('https://neverlandspace.com/mitch-posada-databending-portraits');
        }
        await lhFlow.endNavigation();
        await lhFlow.startNavigation();
        {
                const targetPage = page;
                await targetPage.goto('https://neverlandspace.com/');
        }
        await lhFlow.endNavigation();
        await lhFlow.startNavigation();
        {
                const targetPage = page;
                const promises = [];
                const startWaitingForEvents = () => {
                        promises.push(targetPage.waitForNavigation());
                }
                await puppeteer.Locator.race([
                        targetPage.locator('a:nth-of-type(1) > div.exhibitions-image > div'),
                        targetPage.locator('::-p-xpath(/html/body/div[2]/article/div/a[1]/div[1]/div)'),
                        targetPage.locator(':scope >>> a:nth-of-type(1) > div.exhibitions-image > div')
                ])
                        .setTimeout(timeout)
                        .on('action', () => startWaitingForEvents())
                        .click({
                          offset: {
                            x: 448.9995346069336,
                            y: 259,
                          },
                        });
                await Promise.all(promises);
        }
        await lhFlow.endNavigation();
        await lhFlow.startTimespan();
        {
                const targetPage = page;
                await puppeteer.Locator.race([
                        targetPage.locator('::-p-aria(ENTER EXHIBITION)'),
                        targetPage.locator('div.content-wrap > div > a'),
                        targetPage.locator('::-p-xpath(/html/body/div[2]/div/a)'),
                        targetPage.locator(':scope >>> div.content-wrap > div > a'),
                        targetPage.locator('::-p-text(Enter Exhibition)')
                ])
                        .setTimeout(timeout)
                        .click({
                          offset: {
                            x: 109,
                            y: 25,
                          },
                        });
        }
        {
                const targetPage = page;
                await puppeteer.Locator.race([
                        targetPage.locator('a.next'),
                        targetPage.locator('::-p-xpath(/html/body/div[2]/div/a[2])'),
                        targetPage.locator(':scope >>> a.next')
                ])
                        .setTimeout(timeout)
                        .click({
                          offset: {
                            x: 47,
                            y: 499,
                          },
                        });
        }
        {
                const targetPage = page;
                await puppeteer.Locator.race([
                        targetPage.locator('a.next'),
                        targetPage.locator('::-p-xpath(/html/body/div[2]/div/a[2])'),
                        targetPage.locator(':scope >>> a.next')
                ])
                        .setTimeout(timeout)
                        .click({
                          offset: {
                            x: 37,
                            y: 494,
                          },
                        });
        }
        {
                const targetPage = page;
                await puppeteer.Locator.race([
                        targetPage.locator('a.next'),
                        targetPage.locator('::-p-xpath(/html/body/div[2]/div/a[2])'),
                        targetPage.locator(':scope >>> a.next')
                ])
                        .setTimeout(timeout)
                        .click({
                          offset: {
                            x: 42,
                            y: 474,
                          },
                        });
        }
        {
                const targetPage = page;
                await puppeteer.Locator.race([
                        targetPage.locator('a.next'),
                        targetPage.locator('::-p-xpath(/html/body/div[2]/div/a[2])'),
                        targetPage.locator(':scope >>> a.next')
                ])
                        .setTimeout(timeout)
                        .click({
                          offset: {
                            x: 37,
                            y: 492,
                          },
                        });
        }
        {
                const targetPage = page;
                await puppeteer.Locator.race([
                        targetPage.locator('a.next'),
                        targetPage.locator('::-p-xpath(/html/body/div[2]/div/a[2])'),
                        targetPage.locator(':scope >>> a.next')
                ])
                        .setTimeout(timeout)
                        .click({
                          offset: {
                            x: 42,
                            y: 476,
                          },
                        });
        }
        {
                const targetPage = page;
                await puppeteer.Locator.race([
                        targetPage.locator('a.next'),
                        targetPage.locator('::-p-xpath(/html/body/div[2]/div/a[2])'),
                        targetPage.locator(':scope >>> a.next')
                ])
                        .setTimeout(timeout)
                        .click({
                          offset: {
                            x: 34,
                            y: 489,
                          },
                        });
        }
        {
                const targetPage = page;
                await puppeteer.Locator.race([
                        targetPage.locator('a.next'),
                        targetPage.locator('::-p-xpath(/html/body/div[2]/div/a[2])'),
                        targetPage.locator(':scope >>> a.next')
                ])
                        .setTimeout(timeout)
                        .click({
                          offset: {
                            x: 60,
                            y: 468,
                          },
                        });
        }
        {
                const targetPage = page;
                await puppeteer.Locator.race([
                        targetPage.locator('a.next'),
                        targetPage.locator('::-p-xpath(/html/body/div[2]/div/a[2])'),
                        targetPage.locator(':scope >>> a.next')
                ])
                        .setTimeout(timeout)
                        .click({
                          offset: {
                            x: 60,
                            y: 468,
                          },
                        });
        }
        {
                const targetPage = page;
                await puppeteer.Locator.race([
                        targetPage.locator('a.exhibitions__item--2 > div'),
                        targetPage.locator('::-p-xpath(/html/body/div[2]/div/div[3]/a[5]/div)'),
                        targetPage.locator(':scope >>> a.exhibitions__item--2 > div')
                ])
                        .setTimeout(timeout)
                        .click({
                          offset: {
                            x: 147.0625,
                            y: 142.265625,
                          },
                        });
        }
        await lhFlow.endTimespan();
        await lhFlow.startNavigation();
        {
                const targetPage = page;
                await targetPage.goto('https://neverlandspace.com/mattie-hillock-archive');
        }
        await lhFlow.endNavigation();
        await lhFlow.startNavigation();
        {
                const targetPage = page;
                const promises = [];
                const startWaitingForEvents = () => {
                        promises.push(targetPage.waitForNavigation());
                }
                await puppeteer.Locator.race([
                        targetPage.locator('::-p-aria(EXHIBITIONS)'),
                        targetPage.locator('li:nth-of-type(1) > a'),
                        targetPage.locator('::-p-xpath(/html/body/div[2]/div/nav/ul/li[1]/a)'),
                        targetPage.locator(':scope >>> li:nth-of-type(1) > a'),
                        targetPage.locator('::-p-text(Exhibitions)')
                ])
                        .setTimeout(timeout)
                        .on('action', () => startWaitingForEvents())
                        .click({
                          offset: {
                            x: 38.984375,
                            y: 0,
                          },
                        });
                await Promise.all(promises);
        }
        await lhFlow.endNavigation();
        await lhFlow.startNavigation();
        {
                const targetPage = page;
                const promises = [];
                const startWaitingForEvents = () => {
                        promises.push(targetPage.waitForNavigation());
                }
                await puppeteer.Locator.race([
                        targetPage.locator('a:nth-of-type(5) > div.exhibitions-image > div'),
                        targetPage.locator('::-p-xpath(/html/body/div[2]/article/div/a[5]/div[1]/div)'),
                        targetPage.locator(':scope >>> a:nth-of-type(5) > div.exhibitions-image > div')
                ])
                        .setTimeout(timeout)
                        .on('action', () => startWaitingForEvents())
                        .click({
                          offset: {
                            x: 348,
                            y: 172.6875,
                          },
                        });
                await Promise.all(promises);
        }
        await lhFlow.endNavigation();
        await lhFlow.startTimespan();
        {
                const targetPage = page;
                await puppeteer.Locator.race([
                        targetPage.locator('div.content-wrap > div'),
                        targetPage.locator('::-p-xpath(/html/body/div[2]/div)'),
                        targetPage.locator(':scope >>> div.content-wrap > div')
                ])
                        .setTimeout(timeout)
                        .click({
                          offset: {
                            x: 1153,
                            y: 868,
                          },
                        });
        }
        {
                const targetPage = page;
                await puppeteer.Locator.race([
                        targetPage.locator('::-p-aria(ENTER EXHIBITION)'),
                        targetPage.locator('div.content-wrap > div > a'),
                        targetPage.locator('::-p-xpath(/html/body/div[2]/div/a)'),
                        targetPage.locator(':scope >>> div.content-wrap > div > a'),
                        targetPage.locator('::-p-text(Enter Exhibition)')
                ])
                        .setTimeout(timeout)
                        .click({
                          offset: {
                            x: 89,
                            y: 22,
                          },
                        });
        }
        {
                const targetPage = page;
                await puppeteer.Locator.race([
                        targetPage.locator('a.next'),
                        targetPage.locator('::-p-xpath(/html/body/div[2]/div/a[2])'),
                        targetPage.locator(':scope >>> a.next')
                ])
                        .setTimeout(timeout)
                        .click({
                          offset: {
                            x: 45,
                            y: 489,
                          },
                        });
        }
        {
                const targetPage = page;
                await puppeteer.Locator.race([
                        targetPage.locator('a.next'),
                        targetPage.locator('::-p-xpath(/html/body/div[2]/div/a[2])'),
                        targetPage.locator(':scope >>> a.next')
                ])
                        .setTimeout(timeout)
                        .click({
                          offset: {
                            x: 45,
                            y: 489,
                          },
                        });
        }
        {
                const targetPage = page;
                await puppeteer.Locator.race([
                        targetPage.locator('a.next'),
                        targetPage.locator('::-p-xpath(/html/body/div[2]/div/a[2])'),
                        targetPage.locator(':scope >>> a.next')
                ])
                        .setTimeout(timeout)
                        .click({
                          offset: {
                            x: 45,
                            y: 489,
                          },
                        });
        }
        {
                const targetPage = page;
                await puppeteer.Locator.race([
                        targetPage.locator('a.next'),
                        targetPage.locator('::-p-xpath(/html/body/div[2]/div/a[2])'),
                        targetPage.locator(':scope >>> a.next')
                ])
                        .setTimeout(timeout)
                        .click({
                          offset: {
                            x: 37,
                            y: 471,
                          },
                        });
        }
        {
                const targetPage = page;
                await puppeteer.Locator.race([
                        targetPage.locator('a.next'),
                        targetPage.locator('::-p-xpath(/html/body/div[2]/div/a[2])'),
                        targetPage.locator(':scope >>> a.next')
                ])
                        .setTimeout(timeout)
                        .click({
                          offset: {
                            x: 37,
                            y: 471,
                          },
                        });
        }
        {
                const targetPage = page;
                await puppeteer.Locator.race([
                        targetPage.locator('a.next'),
                        targetPage.locator('::-p-xpath(/html/body/div[2]/div/a[2])'),
                        targetPage.locator(':scope >>> a.next')
                ])
                        .setTimeout(timeout)
                        .click({
                          offset: {
                            x: 53,
                            y: 449,
                          },
                        });
        }
        {
                const targetPage = page;
                await puppeteer.Locator.race([
                        targetPage.locator('a.exhibitions__item--0 > div'),
                        targetPage.locator('::-p-xpath(/html/body/div[2]/div/div[3]/a[3]/div)'),
                        targetPage.locator(':scope >>> a.exhibitions__item--0 > div')
                ])
                        .setTimeout(timeout)
                        .click({
                          offset: {
                            x: 94,
                            y: 165.90625,
                          },
                        });
        }
        await lhFlow.endTimespan();
        await lhFlow.startNavigation();
        {
                const targetPage = page;
                await targetPage.goto('https://neverlandspace.com/rachael-archibald-control');
        }
        await lhFlow.endNavigation();
        await lhFlow.startTimespan();
        {
                const targetPage = page;
                await puppeteer.Locator.race([
                        targetPage.locator('::-p-aria(ENTER EXHIBITION)'),
                        targetPage.locator('div.content-wrap > div > a'),
                        targetPage.locator('::-p-xpath(/html/body/div[2]/div/a)'),
                        targetPage.locator(':scope >>> div.content-wrap > div > a'),
                        targetPage.locator('::-p-text(Enter Exhibition)')
                ])
                        .setTimeout(timeout)
                        .click({
                          offset: {
                            x: 109,
                            y: 38.546875,
                          },
                        });
        }
        {
                const targetPage = page;
                await puppeteer.Locator.race([
                        targetPage.locator('a.next'),
                        targetPage.locator('::-p-xpath(/html/body/div[2]/div/a[2])'),
                        targetPage.locator(':scope >>> a.next')
                ])
                        .setTimeout(timeout)
                        .click({
                          offset: {
                            x: 34,
                            y: 446,
                          },
                        });
        }
        {
                const targetPage = page;
                await puppeteer.Locator.race([
                        targetPage.locator('a.prev'),
                        targetPage.locator('::-p-xpath(/html/body/div[2]/div/a[1])'),
                        targetPage.locator(':scope >>> a.prev')
                ])
                        .setTimeout(timeout)
                        .click({
                          offset: {
                            x: 45,
                            y: 50,
                          },
                        });
        }
        await lhFlow.endTimespan();
        await lhFlow.startNavigation();
        {
                const targetPage = page;
                const promises = [];
                const startWaitingForEvents = () => {
                        promises.push(targetPage.waitForNavigation());
                }
                await puppeteer.Locator.race([
                        targetPage.locator('::-p-aria([role=\\"image\\"]) >>>> ::-p-aria([role=\\"graphics-symbol\\"])'),
                        targetPage.locator('div.nav path'),
                        targetPage.locator('::-p-xpath(//*[@id=\\"nav__logo__letter\\"])'),
                        targetPage.locator(':scope >>> div.nav path')
                ])
                        .setTimeout(timeout)
                        .on('action', () => startWaitingForEvents())
                        .click({
                          offset: {
                            x: 13.011999130249023,
                            y: 20.07200050354004,
                          },
                        });
                await Promise.all(promises);
        }
        await lhFlow.endNavigation();
        await lhFlow.startTimespan();
        {
                const targetPage = page;
                await puppeteer.Locator.race([
                        targetPage.locator('::-p-aria(PROCEED ANYWAY)'),
                        targetPage.locator('div.mobile-alert > a'),
                        targetPage.locator('::-p-xpath(/html/body/div[1]/a)'),
                        targetPage.locator(':scope >>> div.mobile-alert > a'),
                        targetPage.locator('::-p-text(Proceed anyway)')
                ])
                        .setTimeout(timeout)
                        .click({
                          offset: {
                            x: 63.859375,
                            y: 34,
                          },
                        });
        }
        await lhFlow.endTimespan();
        await lhFlow.startNavigation();
        {
                const targetPage = page;
                const promises = [];
                const startWaitingForEvents = () => {
                        promises.push(targetPage.waitForNavigation());
                }
                await puppeteer.Locator.race([
                        targetPage.locator('a:nth-of-type(1) > div.exhibitions-image > div'),
                        targetPage.locator('::-p-xpath(/html/body/div[2]/article/div/a[1]/div[1]/div)'),
                        targetPage.locator(':scope >>> a:nth-of-type(1) > div.exhibitions-image > div')
                ])
                        .setTimeout(timeout)
                        .on('action', () => startWaitingForEvents())
                        .click({
                          offset: {
                            x: 149,
                            y: 94.1875,
                          },
                        });
                await Promise.all(promises);
        }
        await lhFlow.endNavigation();
        await lhFlow.startTimespan();
        {
                const targetPage = page;
                await puppeteer.Locator.race([
                        targetPage.locator('::-p-aria(ENTER EXHIBITION)'),
                        targetPage.locator('div.content-wrap > div > a'),
                        targetPage.locator('::-p-xpath(/html/body/div[2]/div/a)'),
                        targetPage.locator(':scope >>> div.content-wrap > div > a'),
                        targetPage.locator('::-p-text(Enter Exhibition)')
                ])
                        .setTimeout(timeout)
                        .click({
                          offset: {
                            x: 207,
                            y: 22.546875,
                          },
                        });
        }
        {
                const targetPage = page;
                await puppeteer.Locator.race([
                        targetPage.locator('div.is-active > img'),
                        targetPage.locator('::-p-xpath(/html/body/div[2]/div/div[4]/div/div/div[1]/img)'),
                        targetPage.locator(':scope >>> div.is-active > img')
                ])
                        .setTimeout(timeout)
                        .click({
                          offset: {
                            x: 303.6930465698242,
                            y: 324.5062255859375,
                          },
                        });
        }
        {
                const targetPage = page;
                await puppeteer.Locator.race([
                        targetPage.locator('a.next'),
                        targetPage.locator('::-p-xpath(/html/body/div[2]/div/a[2])'),
                        targetPage.locator(':scope >>> a.next')
                ])
                        .setTimeout(timeout)
                        .click({
                          offset: {
                            x: 42,
                            y: 448,
                          },
                        });
        }
        {
                const targetPage = page;
                await puppeteer.Locator.race([
                        targetPage.locator('div.is-active > img'),
                        targetPage.locator('::-p-xpath(/html/body/div[2]/div/div[4]/div/div/div[2]/img)'),
                        targetPage.locator(':scope >>> div.is-active > img')
                ])
                        .setTimeout(timeout)
                        .click({
                          offset: {
                            x: 213.8712478876114,
                            y: 285.60269927978516,
                          },
                        });
        }
        {
                const targetPage = page;
                await puppeteer.Locator.race([
                        targetPage.locator('div.is-active > img'),
                        targetPage.locator('::-p-xpath(/html/body/div[2]/div/div[4]/div/div/div[2]/img)'),
                        targetPage.locator(':scope >>> div.is-active > img')
                ])
                        .setTimeout(timeout)
                        .click({
                          offset: {
                            x: 214.29991006851196,
                            y: 284.9932632446289,
                          },
                        });
        }
        {
                const targetPage = page;
                await puppeteer.Locator.race([
                        targetPage.locator('a.next'),
                        targetPage.locator('::-p-xpath(/html/body/div[2]/div/a[2])'),
                        targetPage.locator(':scope >>> a.next')
                ])
                        .setTimeout(timeout)
                        .click({
                          offset: {
                            x: 44,
                            y: 453,
                          },
                        });
        }
        {
                const targetPage = page;
                await puppeteer.Locator.race([
                        targetPage.locator('a.next'),
                        targetPage.locator('::-p-xpath(/html/body/div[2]/div/a[2])'),
                        targetPage.locator(':scope >>> a.next')
                ])
                        .setTimeout(timeout)
                        .click({
                          offset: {
                            x: 43,
                            y: 452,
                          },
                        });
        }
        {
                const targetPage = page;
                await puppeteer.Locator.race([
                        targetPage.locator('a.next'),
                        targetPage.locator('::-p-xpath(/html/body/div[2]/div/a[2])'),
                        targetPage.locator(':scope >>> a.next')
                ])
                        .setTimeout(timeout)
                        .click({
                          offset: {
                            x: 43,
                            y: 452,
                          },
                        });
        }
        {
                const targetPage = page;
                await puppeteer.Locator.race([
                        targetPage.locator('a.next'),
                        targetPage.locator('::-p-xpath(/html/body/div[2]/div/a[2])'),
                        targetPage.locator(':scope >>> a.next')
                ])
                        .setTimeout(timeout)
                        .click({
                          offset: {
                            x: 43,
                            y: 452,
                          },
                        });
        }
        {
                const targetPage = page;
                await puppeteer.Locator.race([
                        targetPage.locator('a.next'),
                        targetPage.locator('::-p-xpath(/html/body/div[2]/div/a[2])'),
                        targetPage.locator(':scope >>> a.next')
                ])
                        .setTimeout(timeout)
                        .click({
                          offset: {
                            x: 11,
                            y: 440,
                          },
                        });
        }
        {
                const targetPage = page;
                await puppeteer.Locator.race([
                        targetPage.locator('a.prev'),
                        targetPage.locator('::-p-xpath(/html/body/div[2]/div/a[1])'),
                        targetPage.locator(':scope >>> a.prev')
                ])
                        .setTimeout(timeout)
                        .click({
                          offset: {
                            x: 48,
                            y: 453,
                          },
                        });
        }
        {
                const targetPage = page;
                await puppeteer.Locator.race([
                        targetPage.locator('a.next'),
                        targetPage.locator('::-p-xpath(/html/body/div[2]/div/a[2])'),
                        targetPage.locator(':scope >>> a.next')
                ])
                        .setTimeout(timeout)
                        .click({
                          offset: {
                            x: 7,
                            y: 276,
                          },
                        });
        }
        {
                const targetPage = page;
                await puppeteer.Locator.race([
                        targetPage.locator('a.prev'),
                        targetPage.locator('::-p-xpath(/html/body/div[2]/div/a[1])'),
                        targetPage.locator(':scope >>> a.prev')
                ])
                        .setTimeout(timeout)
                        .click({
                          offset: {
                            x: 49,
                            y: 441,
                          },
                        });
        }
        {
                const targetPage = page;
                await puppeteer.Locator.race([
                        targetPage.locator('a.next'),
                        targetPage.locator('::-p-xpath(/html/body/div[2]/div/a[2])'),
                        targetPage.locator(':scope >>> a.next')
                ])
                        .setTimeout(timeout)
                        .click({
                          offset: {
                            x: 47,
                            y: 444,
                          },
                        });
        }
        {
                const targetPage = page;
                await puppeteer.Locator.race([
                        targetPage.locator('a.next'),
                        targetPage.locator('::-p-xpath(/html/body/div[2]/div/a[2])'),
                        targetPage.locator(':scope >>> a.next')
                ])
                        .setTimeout(timeout)
                        .click({
                          offset: {
                            x: 46,
                            y: 444,
                          },
                        });
        }
        {
                const targetPage = page;
                await puppeteer.Locator.race([
                        targetPage.locator('div.is-active > img'),
                        targetPage.locator('::-p-xpath(/html/body/div[2]/div/div[4]/div/div/div[8]/img)'),
                        targetPage.locator(':scope >>> div.is-active > img')
                ])
                        .setTimeout(timeout)
                        .click({
                          offset: {
                            x: 292.84448051452637,
                            y: 443.84566497802734,
                          },
                        });
        }
        {
                const targetPage = page;
                await puppeteer.Locator.race([
                        targetPage.locator('div.is-active > img'),
                        targetPage.locator('::-p-xpath(/html/body/div[2]/div/div[4]/div/div/div[8]/img)'),
                        targetPage.locator(':scope >>> div.is-active > img')
                ])
                        .setTimeout(timeout)
                        .click({
                          offset: {
                            x: 300.897723197937,
                            y: 437.6756362915039,
                          },
                        });
        }
        {
                const targetPage = page;
                await puppeteer.Locator.race([
                        targetPage.locator('div.is-active > img'),
                        targetPage.locator('::-p-xpath(/html/body/div[2]/div/div[4]/div/div/div[8]/img)'),
                        targetPage.locator(':scope >>> div.is-active > img')
                ])
                        .setTimeout(timeout)
                        .click({
                          offset: {
                            x: 256.95462226867676,
                            y: 238.3861541748047,
                          },
                        });
        }
        {
                const targetPage = page;
                await puppeteer.Locator.race([
                        targetPage.locator('a.prev'),
                        targetPage.locator('::-p-xpath(/html/body/div[2]/div/a[1])'),
                        targetPage.locator(':scope >>> a.prev')
                ])
                        .setTimeout(timeout)
                        .click({
                          offset: {
                            x: 61,
                            y: 51,
                          },
                        });
        }
        {
                const targetPage = page;
                await puppeteer.Locator.race([
                        targetPage.locator('ul'),
                        targetPage.locator('::-p-xpath(/html/body/div[2]/div/div[1]/ul)'),
                        targetPage.locator(':scope >>> ul'),
                        targetPage.locator("::-p-text(Bird\\'s Eye\n )")
                ])
                        .setTimeout(timeout)
                        .click({
                          offset: {
                            x: 58,
                            y: 6,
                          },
                        });
        }
        {
                const targetPage = page;
                await puppeteer.Locator.race([
                        targetPage.locator("::-p-aria(BIRD\\'S EYE)"),
                        targetPage.locator('li:nth-of-type(1) > a'),
                        targetPage.locator('::-p-xpath(/html/body/div[2]/div/div[1]/ul/li[1]/a)'),
                        targetPage.locator(':scope >>> li:nth-of-type(1) > a'),
                        targetPage.locator("::-p-text(Bird\\'s Eye)")
                ])
                        .setTimeout(timeout)
                        .click({
                          offset: {
                            x: 45,
                            y: 6,
                          },
                        });
        }
        {
                const targetPage = page;
                await puppeteer.Locator.race([
                        targetPage.locator('div.is-highlighted > div'),
                        targetPage.locator('::-p-xpath(/html/body/div[2]/div/div[4]/div/div/div[5]/div)'),
                        targetPage.locator(':scope >>> div.is-highlighted > div')
                ])
                        .setTimeout(timeout)
                        .click({
                          offset: {
                            x: 19.2449951171875,
                            y: 96.55096435546875,
                          },
                        });
        }
        {
                const targetPage = page;
                await puppeteer.Locator.race([
                        targetPage.locator('ul'),
                        targetPage.locator('::-p-xpath(/html/body/div[2]/div/div[1]/ul)'),
                        targetPage.locator(':scope >>> ul'),
                        targetPage.locator("::-p-text(Bird\\'s Eye\n )")
                ])
                        .setTimeout(timeout)
                        .click({
                          offset: {
                            x: 85,
                            y: 6,
                          },
                        });
        }
        {
                const targetPage = page;
                await puppeteer.Locator.race([
                        targetPage.locator('ul'),
                        targetPage.locator('::-p-xpath(/html/body/div[2]/div/div[1]/ul)'),
                        targetPage.locator(':scope >>> ul'),
                        targetPage.locator("::-p-text(Bird\\'s Eye\n )")
                ])
                        .setTimeout(timeout)
                        .click({
                          offset: {
                            x: 74,
                            y: 6,
                          },
                        });
        }
        {
                const targetPage = page;
                await puppeteer.Locator.race([
                        targetPage.locator('ul'),
                        targetPage.locator('::-p-xpath(/html/body/div[2]/div/div[1]/ul)'),
                        targetPage.locator(':scope >>> ul'),
                        targetPage.locator("::-p-text(Bird\\'s Eye\n )")
                ])
                        .setTimeout(timeout)
                        .click({
                          offset: {
                            x: 58,
                            y: 6,
                          },
                        });
        }
        {
                const targetPage = page;
                await puppeteer.Locator.race([
                        targetPage.locator("::-p-aria(BIRD\\'S EYE)"),
                        targetPage.locator('li:nth-of-type(1) > a'),
                        targetPage.locator('::-p-xpath(/html/body/div[2]/div/div[1]/ul/li[1]/a)'),
                        targetPage.locator(':scope >>> li:nth-of-type(1) > a'),
                        targetPage.locator("::-p-text(Bird\\'s Eye)")
                ])
                        .setTimeout(timeout)
                        .click({
                          offset: {
                            x: 34,
                            y: 6,
                          },
                        });
        }
        {
                const targetPage = page;
                await puppeteer.Locator.race([
                        targetPage.locator('ul'),
                        targetPage.locator('::-p-xpath(/html/body/div[2]/div/div[1]/ul)'),
                        targetPage.locator(':scope >>> ul'),
                        targetPage.locator("::-p-text(Bird\\'s Eye\n )")
                ])
                        .setTimeout(timeout)
                        .click({
                          offset: {
                            x: 122,
                            y: 1,
                          },
                        });
        }
        await lhFlow.endTimespan();
        await lhFlow.startNavigation();
        {
                const targetPage = page;
                const promises = [];
                const startWaitingForEvents = () => {
                        promises.push(targetPage.waitForNavigation());
                }
                await puppeteer.Locator.race([
                        targetPage.locator('::-p-aria(EXIT)'),
                        targetPage.locator('li:nth-of-type(2) > a'),
                        targetPage.locator('::-p-xpath(/html/body/div[2]/div/div[1]/ul/li[2]/a)'),
                        targetPage.locator(':scope >>> li:nth-of-type(2) > a')
                ])
                        .setTimeout(timeout)
                        .on('action', () => startWaitingForEvents())
                        .click({
                          offset: {
                            x: 13.203125,
                            y: 9,
                          },
                        });
                await Promise.all(promises);
        }
        await lhFlow.endNavigation();
        await lhFlow.startNavigation();
        {
                const targetPage = page;
                const promises = [];
                const startWaitingForEvents = () => {
                        promises.push(targetPage.waitForNavigation());
                }
                await puppeteer.Locator.race([
                        targetPage.locator('img'),
                        targetPage.locator('::-p-xpath(/html/body/div[2]/div/a/img)'),
                        targetPage.locator(':scope >>> img')
                ])
                        .setTimeout(timeout)
                        .on('action', () => startWaitingForEvents())
                        .click({
                          offset: {
                            x: 188.25,
                            y: 18,
                          },
                        });
                await Promise.all(promises);
        }
        await lhFlow.endNavigation();
        await lhFlow.startNavigation();
        {
                const targetPage = page;
                const promises = [];
                const startWaitingForEvents = () => {
                        promises.push(targetPage.waitForNavigation());
                }
                await puppeteer.Locator.race([
                        targetPage.locator('::-p-aria(EXHIBITIONS)'),
                        targetPage.locator('li:nth-of-type(1) > a'),
                        targetPage.locator('::-p-xpath(/html/body/div[2]/nav/ul/li[1]/a)'),
                        targetPage.locator(':scope >>> li:nth-of-type(1) > a'),
                        targetPage.locator('::-p-text(Exhibitions)')
                ])
                        .setTimeout(timeout)
                        .on('action', () => startWaitingForEvents())
                        .click({
                          offset: {
                            x: 31.984375,
                            y: 12,
                          },
                        });
                await Promise.all(promises);
        }
        await lhFlow.endNavigation();
        await lhFlow.startNavigation();
        {
                const targetPage = page;
                const promises = [];
                const startWaitingForEvents = () => {
                        promises.push(targetPage.waitForNavigation());
                }
                await puppeteer.Locator.race([
                        targetPage.locator('a:nth-of-type(17) > div.exhibitions-image > div'),
                        targetPage.locator('::-p-xpath(/html/body/div[2]/article/div/a[17]/div[1]/div)'),
                        targetPage.locator(':scope >>> a:nth-of-type(17) > div.exhibitions-image > div')
                ])
                        .setTimeout(timeout)
                        .on('action', () => startWaitingForEvents())
                        .click({
                          delay: 950.8000000119209,
                          offset: {
                            x: 464,
                            y: 158.703125,
                          },
                        });
                await Promise.all(promises);
        }
        await lhFlow.endNavigation();
        await lhFlow.startTimespan();
        {
                const targetPage = page;
                await puppeteer.Locator.race([
                        targetPage.locator('div.homewrap__content'),
                        targetPage.locator('::-p-xpath(/html/body/div[2]/div/div/div[2])'),
                        targetPage.locator(':scope >>> div.homewrap__content')
                ])
                        .setTimeout(timeout)
                        .click({
                          offset: {
                            x: 1152,
                            y: 880,
                          },
                        });
        }
        {
                const targetPage = page;
                await puppeteer.Locator.race([
                        targetPage.locator('::-p-aria(ENTER EXHIBITION)'),
                        targetPage.locator('div.content-wrap > div > a'),
                        targetPage.locator('::-p-xpath(/html/body/div[2]/div/a)'),
                        targetPage.locator(':scope >>> div.content-wrap > div > a'),
                        targetPage.locator('::-p-text(Enter Exhibition)')
                ])
                        .setTimeout(timeout)
                        .click({
                          offset: {
                            x: 117,
                            y: 31,
                          },
                        });
        }
        {
                const targetPage = page;
                await puppeteer.Locator.race([
                        targetPage.locator('a.next'),
                        targetPage.locator('::-p-xpath(/html/body/div[2]/div/a[2])'),
                        targetPage.locator(':scope >>> a.next')
                ])
                        .setTimeout(timeout)
                        .click({
                          offset: {
                            x: 38,
                            y: 498,
                          },
                        });
        }
        {
                const targetPage = page;
                await puppeteer.Locator.race([
                        targetPage.locator('a.next'),
                        targetPage.locator('::-p-xpath(/html/body/div[2]/div/a[2])'),
                        targetPage.locator(':scope >>> a.next')
                ])
                        .setTimeout(timeout)
                        .click({
                          offset: {
                            x: 38,
                            y: 498,
                          },
                        });
        }
        {
                const targetPage = page;
                await puppeteer.Locator.race([
                        targetPage.locator('a.next'),
                        targetPage.locator('::-p-xpath(/html/body/div[2]/div/a[2])'),
                        targetPage.locator(':scope >>> a.next')
                ])
                        .setTimeout(timeout)
                        .click({
                          offset: {
                            x: 38,
                            y: 498,
                          },
                        });
        }
        {
                const targetPage = page;
                await puppeteer.Locator.race([
                        targetPage.locator('a.next'),
                        targetPage.locator('::-p-xpath(/html/body/div[2]/div/a[2])'),
                        targetPage.locator(':scope >>> a.next')
                ])
                        .setTimeout(timeout)
                        .click({
                          offset: {
                            x: 42,
                            y: 492,
                          },
                        });
        }
        {
                const targetPage = page;
                await puppeteer.Locator.race([
                        targetPage.locator('a.next'),
                        targetPage.locator('::-p-xpath(/html/body/div[2]/div/a[2])'),
                        targetPage.locator(':scope >>> a.next')
                ])
                        .setTimeout(timeout)
                        .click({
                          offset: {
                            x: 42,
                            y: 492,
                          },
                        });
        }
        {
                const targetPage = page;
                await puppeteer.Locator.race([
                        targetPage.locator('a.next'),
                        targetPage.locator('::-p-xpath(/html/body/div[2]/div/a[2])'),
                        targetPage.locator(':scope >>> a.next')
                ])
                        .setTimeout(timeout)
                        .click({
                          delay: 809.6000000238419,
                          offset: {
                            x: 42,
                            y: 492,
                          },
                        });
        }
        {
                const targetPage = page;
                await puppeteer.Locator.race([
                        targetPage.locator('a.next'),
                        targetPage.locator('::-p-xpath(/html/body/div[2]/div/a[2])'),
                        targetPage.locator(':scope >>> a.next')
                ])
                        .setTimeout(timeout)
                        .click({
                          offset: {
                            x: 42,
                            y: 492,
                          },
                        });
        }
        {
                const targetPage = page;
                await puppeteer.Locator.race([
                        targetPage.locator('a.next'),
                        targetPage.locator('::-p-xpath(/html/body/div[2]/div/a[2])'),
                        targetPage.locator(':scope >>> a.next')
                ])
                        .setTimeout(timeout)
                        .click({
                          offset: {
                            x: 42,
                            y: 492,
                          },
                        });
        }
        {
                const targetPage = page;
                await puppeteer.Locator.race([
                        targetPage.locator('a.next'),
                        targetPage.locator('::-p-xpath(/html/body/div[2]/div/a[2])'),
                        targetPage.locator(':scope >>> a.next')
                ])
                        .setTimeout(timeout)
                        .click({
                          offset: {
                            x: 42,
                            y: 492,
                          },
                        });
        }
        {
                const targetPage = page;
                await puppeteer.Locator.race([
                        targetPage.locator('a.next'),
                        targetPage.locator('::-p-xpath(/html/body/div[2]/div/a[2])'),
                        targetPage.locator(':scope >>> a.next')
                ])
                        .setTimeout(timeout)
                        .click({
                          offset: {
                            x: 42,
                            y: 492,
                          },
                        });
        }
        {
                const targetPage = page;
                await puppeteer.Locator.race([
                        targetPage.locator('::-p-aria(AGAIN)'),
                        targetPage.locator('a.js-rewind'),
                        targetPage.locator('::-p-xpath(/html/body/div[2]/div/div[3]/div[1]/a[1])'),
                        targetPage.locator(':scope >>> a.js-rewind'),
                        targetPage.locator('::-p-text(Again)')
                ])
                        .setTimeout(timeout)
                        .click({
                          offset: {
                            x: 64,
                            y: 13,
                          },
                        });
        }
        {
                const targetPage = page;
                await puppeteer.Locator.race([
                        targetPage.locator('li:nth-of-type(1)'),
                        targetPage.locator('::-p-xpath(/html/body/div[2]/div/div[1]/ul/li[1])'),
                        targetPage.locator(':scope >>> li:nth-of-type(1)')
                ])
                        .setTimeout(timeout)
                        .click({
                          offset: {
                            x: 58,
                            y: 3,
                          },
                        });
        }
        {
                const targetPage = page;
                await puppeteer.Locator.race([
                        targetPage.locator("::-p-aria(BIRD\\'S EYE)"),
                        targetPage.locator('li:nth-of-type(1) > a'),
                        targetPage.locator('::-p-xpath(/html/body/div[2]/div/div[1]/ul/li[1]/a)'),
                        targetPage.locator(':scope >>> li:nth-of-type(1) > a'),
                        targetPage.locator("::-p-text(Bird\\'s Eye)")
                ])
                        .setTimeout(timeout)
                        .click({
                          offset: {
                            x: 36,
                            y: 3,
                          },
                        });
        }
        await lhFlow.endTimespan();
        const lhFlowReport = await lhFlow.generateReport();
        fs.writeFileSync(__dirname + '/flow.report.html', lhFlowReport)

        await browser.close();

})().catch(err => {
        console.error(err);
        process.exit(1);
});

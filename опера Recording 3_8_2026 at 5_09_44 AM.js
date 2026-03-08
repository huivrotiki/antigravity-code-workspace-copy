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
        const lhFlow = await lhApi.startFlow(page, {name: 'Recording 3/8/2026 at 5:09:44 AM', config, flags});
        {
                const targetPage = page;
                await targetPage.setViewport({
                        width: 1558,
                        height: 1080
                })
        }
        await lhFlow.startNavigation();
        {
                const targetPage = page;
                await targetPage.goto('https://www.operaneon.com/lp-b?utm_source=adwords&utm_medium=PA&utm_campaign=WW%20-%20SEARCH%20-%20EN%20-%20NEON%20-%20Brand%20-%20MKT%20-%20AGENCY&gad_source=1&gad_campaignid=23470753839&gbraid=0AAAABCRQn5atjOImB9pwW17ZJAED2lUlT&gclid=CjwKCAiAtq_NBhA_EiwA78nNWKEKSsLvSPl3Floxm8C2ZCwIExsuWWh8z92lD3s9OmKOBq9Og8CcaBoCLa4QAvD_BwE');
        }
        await lhFlow.endNavigation();
        await lhFlow.startTimespan();
        {
                const targetPage = page;
                await puppeteer.Locator.race([
                        targetPage.locator('::-p-aria(Open navigation menu)'),
                        targetPage.locator('nav > a.Button_hasIcon__ABgF5'),
                        targetPage.locator('::-p-xpath(/html/body/div[2]/header/div/nav/a[3])'),
                        targetPage.locator(':scope >>> nav > a.Button_hasIcon__ABgF5')
                ])
                        .setTimeout(timeout)
                        .click({
                          offset: {
                            x: 47.875,
                            y: 9,
                          },
                        });
        }
        {
                const targetPage = page;
                await puppeteer.Locator.race([
                        targetPage.locator('div.Header_overlay__QkI_s'),
                        targetPage.locator('::-p-xpath(/html/body/div[2]/header/div/div[2])'),
                        targetPage.locator(':scope >>> div.Header_overlay__QkI_s')
                ])
                        .setTimeout(timeout)
                        .click({
                          offset: {
                            x: 1195,
                            y: 399,
                          },
                        });
        }
        {
                const targetPage = page;
                await puppeteer.Locator.race([
                        targetPage.locator('section:nth-of-type(2) > div:nth-of-type(1) div.Cluster_useage__ZnJ_v > p'),
                        targetPage.locator('::-p-xpath(/html/body/div[2]/main/article/section[2]/div[1]/div[1]/div[1]/p)'),
                        targetPage.locator(':scope >>> section:nth-of-type(2) > div:nth-of-type(1) div.Cluster_useage__ZnJ_v > p'),
                        targetPage.locator('::-p-text(Chat / Code /)')
                ])
                        .setTimeout(timeout)
                        .click({
                          offset: {
                            x: 113,
                            y: 5.984375,
                          },
                        });
        }
        {
                const targetPage = page;
                await puppeteer.Locator.race([
                        targetPage.locator('section:nth-of-type(2) > div:nth-of-type(1) div.Cluster_useage__ZnJ_v > p'),
                        targetPage.locator('::-p-xpath(/html/body/div[2]/main/article/section[2]/div[1]/div[1]/div[1]/p)'),
                        targetPage.locator(':scope >>> section:nth-of-type(2) > div:nth-of-type(1) div.Cluster_useage__ZnJ_v > p'),
                        targetPage.locator('::-p-text(Chat / Code /)')
                ])
                        .setTimeout(timeout)
                        .click({
                          offset: {
                            x: 36,
                            y: 13.984375,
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

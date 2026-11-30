import type { Page } from "@playwright/test";
import { expect } from "@playwright/test";

import config from '../../config/config.json' with {type: 'json'};

export class WebCommons {
    page: Page;

    constructor(page: Page) {
        this.page =page;
        
    }
    //common method to launch the application and verify the title of the application

    async launchApplication(){
        await this.page.goto(config.web.url);
        await expect(this.page).toHaveTitle(config.web.url);
    }

    //common method to generate a web element from the loactor
    async element(loactor: string){
        return this.page.locator(loactor);
    }

    //common method to click on the element
    async click(loactor: string){
        const element = await this.element(loactor);
        await element.click();
    }
    //common method to type the text into a text box
    async this(loactor:string,text: string){

        const textbox =await this.element(loactor);
        await textbox.clear();
        await textbox.fill(text);

    }
}
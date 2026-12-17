import { Directive, ViewContainerRef, ContentChildren } from '@angular/core';
import { ComplexBase, ArrayBase, setValue } from '@syncfusion/ej2-angular-base';



let input: string[] = ['groupBy', 'keywords', 'name', 'value'];
let outputs: string[] = [];
/**
 * Represents the Essential JS 2 Angular EmojiPicker Component.
 * ```html
 * <ejs-emojipicker>
 *   <e-items>
 *     <e-item>
 *     </e-item>
 *   </e-items>
 * </ejs-emojipicker>
 * ```
 */
@Directive({
    selector: 'ejs-emojipicker>e-items>e-item',
    inputs: input,
    outputs: outputs,
    standalone: true,
    queries: {
    }
})
export class ItemDirective extends ComplexBase<ItemDirective> {
    public directivePropList: any;
	


    /** 
     * Specifies the group (category) of the item. Items that share the same `groupBy` value are shown 
     * under one category in the category toolbar. When no item has a `groupBy` value, the items are shown 
     * as one flat grid without the category toolbar.
     * @default ''
     */
    public declare groupBy: any;
    /** 
     * Specifies additional search terms for the item.
     * @default []
     */
    public declare keywords: any;
    /** 
     * Specifies the name of the item. It is used for searching, as the tooltip and as the accessible name.
     * @default ''
     */
    public declare name: any;
    /** 
     * Specifies the value that is shown in the picker and returned when the item is selected. 
     * Multi code point sequences such as ZWJ emojis and flags are supported.
     * @default ''
     */
    public declare value: any;

    constructor(private viewContainerRef:ViewContainerRef) {
        super();
        setValue('currentInstance', this, this.viewContainerRef);
        this.registerEvents(outputs);
        this.directivePropList = input;
    }
}

/**
 * Item Array Directive
 * @private
 */
@Directive({
    selector: 'ejs-emojipicker>e-items',
    standalone: true,
    queries: {
        children: new ContentChildren(ItemDirective)
    },
})
export class ItemsDirective extends ArrayBase<ItemsDirective> {
    constructor() {
        super('items');
    }
}
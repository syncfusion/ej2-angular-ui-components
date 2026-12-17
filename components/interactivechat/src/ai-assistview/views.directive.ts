import { Directive, ViewContainerRef, ContentChildren, ContentChild } from '@angular/core';
import { ComplexBase, ArrayBase, setValue } from '@syncfusion/ej2-angular-base';
import { Template } from '@syncfusion/ej2-angular-base';


let input: string[] = ['iconCss', 'name', 'type', 'viewTemplate'];
let outputs: string[] = [];
/**
 * Represents the Essential JS 2 Angular AIAssistView Component.
 * ```html
 * <ejs-aiassistview> 
 *   <e-views>
 *     <e-view>
 *      </e-view>
 *    </e-views>
 * </ejs-aiassistview>
 * ```
 */
@Directive({
    selector: 'ejs-aiassistview>e-views>e-view',
    inputs: input,
    outputs: outputs,
    standalone: true,
    queries: {
        viewTemplate: new ContentChild('viewTemplate')
    }
})
export class ViewDirective extends ComplexBase<ViewDirective> {
    public directivePropList: any;
	


    /** 
     * Specifies the type of the assist view.
     * @isenumeration true
     * @default AssistViewType.Assist
     * @asptype AssistViewType
     */
    public declare type: any;
    /** 
     * Specifies a built-in icon name or icon CSS classes.
     * @default ''
     */
    public declare iconCss: any;
    /** 
     * Specifies the navigation label.
     * @default ''
     */
    public declare name: any;

    constructor(private viewContainerRef:ViewContainerRef) {
        super();
        setValue('currentInstance', this, this.viewContainerRef);
        this.registerEvents(outputs);
        this.directivePropList = input;
    }
}
Template()(ViewDirective.prototype, 'viewTemplate');

/**
 * View Array Directive
 * @private
 */
@Directive({
    selector: 'ejs-aiassistview>e-views',
    standalone: true,
    queries: {
        children: new ContentChildren(ViewDirective)
    },
})
export class ViewsDirective extends ArrayBase<ViewsDirective> {
    constructor() {
        super('views');
    }
}
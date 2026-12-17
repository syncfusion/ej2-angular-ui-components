import { Directive, ViewContainerRef, ContentChildren } from '@angular/core';
import { ComplexBase, ArrayBase, setValue } from '@syncfusion/ej2-angular-base';



let input: string[] = ['address', 'height', 'id', 'isTextBox', 'left', 'richText', 'rotation', 'style', 'text', 'top', 'type', 'width'];
let outputs: string[] = [];
/**
 * `e-shape` directive represent a shape of the Angular Spreadsheet.
 * It must be contained in a `e-sheet` directive.
 * ```html
 * <ejs-spreadsheet>
 *   <e-sheets>
 *    <e-sheet>
 *    <e-shapes>
 *    <e-shape></e-shape>
 *    </e-shapes>
 *    </e-sheet>
 *   </e-sheets>
 * </ejs-spreadsheet>
 * ```
 */
@Directive({
    selector: 'e-shapes>e-shape',
    inputs: input,
    outputs: outputs,
    standalone: true,
    queries: {
    }
})
export class ShapeDirective extends ComplexBase<ShapeDirective> {
    public directivePropList: any;
	


    /** 
     * Specifies the workbook shape type.
     * @default 'Rect'
     */
    public declare type: any;
    /** 
     * Specifies the worksheet location where the shape is anchored. 
     * The value can be provided as: 
     * - A cell reference string (for example, 'C5') 
     * - A zero-based row and column index array (for example, [0, 0]) 
     * If the `left` and `top` properties are not specified, 
     * the shape position is automatically calculated from the referenced cell.
     * @default null
     */
    public declare address: any;
    /** 
     * Specifies the height of the shape, in pixels.
     * @default 0
     */
    public declare height: any;
    /** 
     * Specifies the unique shape identifier.
     * @default ''
     */
    public declare id: any;
    /** 
     * Specifies whether the shape is a Text Box type.
     * @default false
     */
    public declare isTextBox: any;
    /** 
     * Specifies the left position of the shape, in pixels.
     * @default 0
     */
    public declare left: any;
    /** 
     * Specifies the rich text segments for shape text.
     * @default []
     */
    public declare richText: any;
    /** 
     * Specifies the shape rotation angle.
     * @default 0
     */
    public declare rotation: any;
    /** 
     * Specifies the visual style of the shape.
     * @default {}
     */
    public declare style: any;
    /** 
     * Specifies the text content of the shape.
     * @default ''
     */
    public declare text: any;
    /** 
     * Specifies the top position of the shape, in pixels.
     * @default 0
     */
    public declare top: any;
    /** 
     * Specifies the width of the shape, in pixels.
     * @default 0
     */
    public declare width: any;

    constructor(private viewContainerRef:ViewContainerRef) {
        super();
        setValue('currentInstance', this, this.viewContainerRef);
        this.registerEvents(outputs);
        this.directivePropList = input;
    }
}

/**
 * Shape Array Directive
 * @private
 */
@Directive({
    selector: 'e-sheet>e-shapes',
    standalone: true,
    queries: {
        children: new ContentChildren(ShapeDirective)
    },
})
export class ShapesDirective extends ArrayBase<ShapesDirective> {
    constructor() {
        super('shapes');
    }
}
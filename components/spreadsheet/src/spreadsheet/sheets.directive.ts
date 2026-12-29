import { Directive, ViewContainerRef, ContentChildren, ContentChild } from '@angular/core';
import { ComplexBase, ArrayBase, setValue } from '@syncfusion/ej2-angular-base';

import { RowsDirective } from './rows.directive';
import { ColumnsDirective } from './columns.directive';
import { RangesDirective } from './ranges.directive';
import { ConditionalFormatsDirective } from './conditionalformats.directive';
import { FormControlsDirective } from './formcontrols.directive';
import { ShapesDirective } from './shapes.directive';

let input: string[] = ['activeCell', 'colCount', 'columns', 'conditionalFormats', 'formControls', 'frozenColumns', 'frozenRows', 'index', 'isProtected', 'isReadOnly', 'name', 'paneTopLeftCell', 'password', 'protectSettings', 'ranges', 'rowCount', 'rows', 'selectedRange', 'shapes', 'showGridLines', 'showHeaders', 'standardHeight', 'state', 'topLeftCell', 'usedRange', 'zoomFactor'];
let outputs: string[] = [];
/**
 * `e-sheet` directive represent a sheet of the Angular Spreadsheet.
 * It must be contained in a Spreadsheet component(`ejs-spreadsheet`).
 * ```html
 * <ejs-spreadsheet>
 *   <e-sheets>
 *    <e-sheet></e-sheet>
 *    <e-sheet></e-sheet>
 *   </e-sheets>
 * </ejs-spreadsheet>
 * ```
 */
@Directive({
    selector: 'e-sheets>e-sheet',
    inputs: input,
    outputs: outputs,
    standalone: true,
    queries: {
        childRows: new ContentChild(RowsDirective),
        childColumns: new ContentChild(ColumnsDirective),
        childRanges: new ContentChild(RangesDirective),
        childConditionalFormats: new ContentChild(ConditionalFormatsDirective),
        childFormControls: new ContentChild(FormControlsDirective),
        childShapes: new ContentChild(ShapesDirective)
    }
})
export class SheetDirective extends ComplexBase<SheetDirective> {
    public directivePropList: any;
	
    public declare childRows: any;
    public declare childColumns: any;
    public declare childRanges: any;
    public declare childConditionalFormats: any;
    public declare childFormControls: any;
    public declare childShapes: any;
    public tags: string[] = ['rows', 'columns', 'ranges', 'conditionalFormats', 'formControls', 'shapes'];
    /** 
     * Specifies active cell within `selectedRange` in the sheet.
     * @default 'A1'
     */
    public declare activeCell: any;
    /** 
     * Defines the number of columns to be rendered in the sheet.
     * @default 100
     * @asptype int
     */
    public declare colCount: any;
    /** 
     * Configures column and its properties for the sheet.
     * @default null
     */
    public declare columns: any;
    /** 
     * Specifies the conditional formatting for the sheet.
     * @default []
     */
    public declare conditionalFormats: any;
    /** 
     * Specifies the collection of form controls in the sheet.
     * @default []
     */
    public declare formControls: any;
    /** 
     * Gets or sets the number of frozen columns.
     * @default 0
     * @asptype int
     */
    public declare frozenColumns: any;
    /** 
     * Gets or sets the number of frozen rows.
     * @default 0
     * @asptype int
     */
    public declare frozenRows: any;
    /** 
     * Specifies index of the sheet. Based on the index, sheet properties are applied.
     * @default 0
     * @asptype int
     */
    public declare index: any;
    /** 
     * Specifies to  protect the cells in the sheet.
     * @default false
     */
    public declare isProtected: any;
    /** 
     * Specifies whether the sheet is read-only. When `true`, user-initiated editing in the sheet is blocked. 
     * The `actionBegin` event can override this per action through its `isReadOnly` argument.
     * @default false
     */
    public declare isReadOnly: any;
    /** 
     * Specifies the name of the sheet, the name will show in the sheet tabs.
     * @default ''
     */
    public declare name: any;
    /** 
     * Represents the freeze pane top left cell. Its default value would be based on the number of freeze rows and columns.
     * @default 'A1'
     */
    public declare paneTopLeftCell: any;
    /** 
     * Specifies the password.
     * @default ''
     */
    public declare password: any;
    /** 
     * Configures protect and its options.
     * @default { selectCells: false, formatCells: false, formatRows: false, formatColumns: false, insertLink: false  }
     */
    public declare protectSettings: any;
    /** 
     * Specifies the collection of range for the sheet.
     * @default []
     */
    public declare ranges: any;
    /** 
     * Defines the number of rows to be rendered in the sheet.
     * @default 100
     * @asptype int
     */
    public declare rowCount: any;
    /** 
     * Configures row and its properties for the sheet.
     * @default null
     */
    public declare rows: any;
    /** 
     * Specifies selected range in the sheet. 
     *  
     * @default 'A1:A1'
     */
    public declare selectedRange: any;
    /** 
     * Specifies the collection of shapes for the sheet.
     * @default []
     */
    public declare shapes: any;
    /** 
     * Specifies to show / hide grid lines in the sheet.
     * @default true
     */
    public declare showGridLines: any;
    /** 
     * Specifies to show / hide column and row headers in the sheet.
     * @default true
     */
    public declare showHeaders: any;
    /** 
     * Represents the standard height of the sheet.
     * @default null
     * @asptype double
     * @aspdefaultvalue null
     */
    public declare standardHeight: any;
    /** 
     * Specifies the sheet visibility state. There must be at least one visible sheet in Spreadsheet.
     * @default 'Visible'
     */
    public declare state: any;
    /** 
     * Specified cell will be positioned at the upper-left corner of the sheet.
     * @default 'A1'
     */
    public declare topLeftCell: any;
    /** 
     * Defines the used range of the sheet.
     * @default { rowIndex: 0, colIndex: 0 }
     */
    public declare usedRange: any;
    /** 
     * Specifies the zoom factor applied to the sheet. 
     * The value must be between 0.25 (25%) and 4 (400%).
     * @default 1
     */
    public declare zoomFactor: any;

    constructor(private viewContainerRef:ViewContainerRef) {
        super();
        setValue('currentInstance', this, this.viewContainerRef);
        this.registerEvents(outputs);
        this.directivePropList = input;
    }
}

/**
 * Sheet Array Directive
 * @private
 */
@Directive({
    selector: 'ejs-spreadsheet>e-sheets',
    standalone: true,
    queries: {
        children: new ContentChildren(SheetDirective)
    },
})
export class SheetsDirective extends ArrayBase<SheetsDirective> {
    constructor() {
        super('sheets');
    }
}
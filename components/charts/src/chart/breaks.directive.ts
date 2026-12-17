import { Directive, ViewContainerRef, ContentChildren } from '@angular/core';
import { ComplexBase, ArrayBase, setValue } from '@syncfusion/ej2-angular-base';



let input: string[] = ['amplitude', 'border', 'enable', 'end', 'fill', 'frequency', 'gap', 'isRepeat', 'lineType', 'opacity', 'repeatEvery', 'repeatUntil', 'start'];
let outputs: string[] = [];
/**
 * Break Directive
 * ```html
 * <e-axis>
 * <e-breaks>
 * <e-break></e-break>
 * </e-breaks>
 * </e-axis>
 * ```
 */
@Directive({
    selector: 'e-axis>e-breaks>e-break',
    inputs: input,
    outputs: outputs,
    standalone: true,
    queries: {
    }
})
export class BreakDirective extends ComplexBase<BreakDirective> {
    public directivePropList: any;
	


    /** 
     * Height, in pixels, of a wave or zigzag. Ignored for Straight, Curve and None.
     * @default 4
     */
    public declare amplitude: any;
    /** 
     * Stroke of the marker lines. A null color uses the axis line color of the theme.
     */
    public declare border: any;
    /** 
     * Enables or disables this break. When false, the range stays on the axis.
     * @default false
     */
    public declare enable: any;
    /** 
     * End of the hidden range. It must be greater than the start.
     * @default null
     * @asptype object
     */
    public declare end: any;
    /** 
     * Fill of the gap area. When null or transparent, the gap is removed: the series is clipped out of it and the chart background is drawn over labels and markers. 
     * When set, the fill is drawn above the series at the configured `opacity` and the content beneath stays visible.
     * @default null
     */
    public declare fill: any;
    /** 
     * Number of waves or zigzag peaks across the plot area. When null, one cycle per 20 px is used.
     * @default null
     */
    public declare frequency: any;
    /** 
     * Width, in pixels, of the gap between the two segments. 0 joins the segments with only the marker lines.
     * @default 10
     */
    public declare gap: any;
    /** 
     * Repeats the break at a fixed interval.
     * @default false
     */
    public declare isRepeat: any;
    /** 
     * Shape of the two marker lines drawn at the edges of the gap.
     * @default 'Wave'
     */
    public declare lineType: any;
    /** 
     * Opacity of the gap fill. It applies only when `fill` is set; the content behind the gap stays visible through it. 
     * When `fill` is null or transparent, the gap is fully removed.
     * @default 0.9
     */
    public declare opacity: any;
    /** 
     * Interval between repeats, in axis units. For a DateTime axis it is in milliseconds.
     * @default null
     * @asptype object
     */
    public declare repeatEvery: any;
    /** 
     * Last value at which a repeat may start. When null, the break repeats up to the axis maximum.
     * @default null
     * @asptype object
     */
    public declare repeatUntil: any;
    /** 
     * Start of the hidden range. For a DateTime axis it accepts a Date, an ISO string or a timestamp.
     * @default null
     * @asptype object
     */
    public declare start: any;

    constructor(private viewContainerRef:ViewContainerRef) {
        super();
        setValue('currentInstance', this, this.viewContainerRef);
        this.registerEvents(outputs);
        this.directivePropList = input;
    }
}

/**
 * Break Array Directive
 * @private
 */
@Directive({
    selector: 'e-axis>e-breaks',
    standalone: true,
    queries: {
        children: new ContentChildren(BreakDirective)
    },
})
export class BreaksDirective extends ArrayBase<BreaksDirective> {
    constructor() {
        super('breaks');
    }
}
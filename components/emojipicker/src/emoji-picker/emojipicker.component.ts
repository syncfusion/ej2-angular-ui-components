import { Component, ElementRef, ViewContainerRef, ValueProvider, Renderer2, Injector, ChangeDetectionStrategy, ChangeDetectorRef, forwardRef, ContentChild } from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { ComponentBase, IComponentBase, applyMixins, ComponentMixins, PropertyCollectionInfo, FormBase, setValue } from '@syncfusion/ej2-angular-base';
import { EmojiPicker } from '@syncfusion/ej2-emoji-picker';

import { ItemsDirective } from './items.directive';

export const inputs: string[] = ['cssClass','disabled','enablePersistence','enableRtl','enableSearch','focusOnClose','iconCss','itemTemplate','items','locale','popupHeight','popupWidth','relateTo','showButton','showRecent'];
export const outputs: string[] = ['beforeClose','beforeOpen','close','created','destroyed','open','search','select'];
export const twoWays: string[] = [];


@Component({
    selector: 'ejs-emojipicker',
    inputs: inputs,
    outputs: outputs,
    template: '',
    changeDetection: ChangeDetectionStrategy.OnPush,
    standalone: true,
    providers: [
        {
            provide: NG_VALUE_ACCESSOR,
            useExisting: forwardRef(() => EmojiPickerComponent),
            multi: true
        }
    ],
    queries: {
        childItems: new ContentChild(ItemsDirective)
    }
})
@ComponentMixins([ComponentBase, FormBase])
export class EmojiPickerComponent extends EmojiPicker implements IComponentBase {
    public formCompContext : any;
    public formContext : any;
    public declare tagObjects: any;
	declare beforeClose: any;
	declare beforeOpen: any;
	declare close: any;
	declare created: any;
	declare destroyed: any;
	declare open: any;
	declare search: any;
	public declare select: any;
    public declare childItems: any;
    public tags: string[] = ['items'];

    private skipFromEvent:boolean = true;
    constructor(private ngEle: ElementRef, private srenderer: Renderer2, private viewContainerRef:ViewContainerRef, private injector: Injector, private cdr: ChangeDetectorRef) {
        super();
        this.element = this.ngEle.nativeElement;
        this.injectedModules = this.injectedModules || [];

        this.registerEvents(outputs);
        this.addTwoWay.call(this, twoWays);
        setValue('currentInstance', this, this.viewContainerRef);
        this.formContext  = new FormBase();
        this.formCompContext  = new ComponentBase();
    }

    public registerOnChange(registerFunction: (_: any) => void): void {
    }

    public registerOnTouched(registerFunction: () => void): void {
    }

    public writeValue(value: any): void {
    }
    
    public setDisabledState(disabled: boolean): void {
    }

    public ngOnInit() {
        this.formCompContext.ngOnInit(this);
    }

    public ngAfterViewInit(): void {
        this.formContext.ngAfterViewInit(this);
    }

    public ngOnDestroy(): void {
        this.formCompContext.ngOnDestroy(this);
    }

    public ngAfterContentChecked(): void {
        this.tagObjects[0].instance = this.childItems;
        this.formCompContext.ngAfterContentChecked(this);
    }

    public declare registerEvents: (eventList: string[]) => void;
    public declare addTwoWay: (propList: string[]) => void;
}


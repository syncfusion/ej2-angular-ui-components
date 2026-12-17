import { Component, ElementRef, ViewContainerRef, ValueProvider, Renderer2, Injector, ChangeDetectionStrategy, ChangeDetectorRef, forwardRef, ContentChild } from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { ComponentBase, IComponentBase, applyMixins, ComponentMixins, PropertyCollectionInfo, FormBase, setValue } from '@syncfusion/ej2-angular-base';
import { FormRenderer } from '@syncfusion/ej2-form-renderer';

import { CustomWidgetSettingsDirective } from './customwidgetsettings.directive';

export const inputs: string[] = ['className','customWidgetSettings','dataModel','enableHtmlSanitizer','enablePersistence','enableRtl','layout','locale','schema'];
export const outputs: string[] = ['focus', 'blur', 'buttonClick','change','created','failure','submit','dataModelChange'];
export const twoWays: string[] = ['dataModel'];

/**
 * Represents the Angular FormRenderer Component.
 * ```html
 * <ejs-form-renderer></ejs-form-renderer>
 * ```
 */
@Component({
    selector: '[ejs-form-renderer], ejs-form-renderer',
    inputs: inputs,
    outputs: outputs,
    template: '',
    changeDetection: ChangeDetectionStrategy.OnPush,
    standalone: true,
    providers: [
        {
            provide: NG_VALUE_ACCESSOR,
            useExisting: forwardRef(() => FormRendererComponent),
            multi: true
        }
    ],
    queries: {
        childCustomWidgetSettings: new ContentChild(CustomWidgetSettingsDirective)
    }
})
@ComponentMixins([ComponentBase, FormBase])
export class FormRendererComponent extends FormRenderer implements IComponentBase {
    public formCompContext : any;
    public formContext : any;
    public declare tagObjects: any;
	declare buttonClick: any;
	declare change: any;
	declare created: any;
	declare failure: any;
	declare submit: any;
	public declare dataModelChange: any;
    public declare childCustomWidgetSettings: any;
    public tags: string[] = ['customWidgetSettings'];

    public declare focus: any;
    public declare blur: any;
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
        this.tagObjects[0].instance = this.childCustomWidgetSettings;
        this.formCompContext.ngAfterContentChecked(this);
    }

    public declare registerEvents: (eventList: string[]) => void;
    public declare addTwoWay: (propList: string[]) => void;
}


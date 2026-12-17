import { Component, ElementRef, ViewContainerRef, ValueProvider, Renderer2, Injector, ChangeDetectionStrategy, ChangeDetectorRef, forwardRef } from '@angular/core';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { ComponentBase, IComponentBase, applyMixins, ComponentMixins, PropertyCollectionInfo, FormBase, setValue } from '@syncfusion/ej2-angular-base';
import { RichTextEditorUI } from '@syncfusion/ej2-richtexteditor-ui';



export const inputs: string[] = ['aiAssistSettings','allowedCssProperties','audioSettings','backgroundColor','clearFormatSettings','codeBlockSettings','collaborationSettings','commentSettings','counterSettings','cssClass','dialogSettings','emojiSettings','enableFormSupport','enablePersistence','enableRtl','enabled','extensions','fontColor','fontFamily','fontSize','format','formatPainterSettings','fullScreenMode','height','htmlAttributes','imageSettings','importExportSettings','interactionSettings','keyBindings','lineHeight','linkSettings','listSettings','locale','mentionSettings','pasteCleanupSettings','placeholder','quickToolbarSettings','readOnly','resizeSettings','saveInterval','sidebarSettings','slashCommandSettings','tableSettings','toolbarSettings','trackChangesSettings','undoRedoSteps','undoRedoTimer','value','valueFormat','versionHistorySettings','videoSettings','width'];
export const outputs: string[] = ['afterPasteCleanup','aiResponseError','beforeAIPromptSend','beforeCommandExecute','beforeDialogClose','beforeDialogOpen','beforeFileDrop','beforeFileUpload','beforeKeyAction','beforePasteCleanup','beforeSidebarClose','beforeSidebarOpen','blur','change','commandExecuted','created','destroyed','documentExporting','fileRemoving','fileSelected','fileUploadFailed','fileUploadSuccess','fileUploading','focus','formatPainted','formatPainterStateChange','resizeStart','resizeStop','resizing','selectionChanged','wordImporting','valueChange'];
export const twoWays: string[] = ['value'];

/**
 * `ejs-richtexteditor-ui` represents the Angular Rich Text Editor UI component.
 * ```html
 * <ejs-richtexteditor-ui></ejs-richtexteditor-ui>
 * ```
 */
@Component({
    selector: 'ejs-richtexteditor-ui',
    inputs: inputs,
    outputs: outputs,
    template: '',
    changeDetection: ChangeDetectionStrategy.OnPush,
    standalone: true,
    providers: [
        {
            provide: NG_VALUE_ACCESSOR,
            useExisting: forwardRef(() => RichTextEditorUIComponent),
            multi: true
        }
    ],
    queries: {
    }
})
@ComponentMixins([ComponentBase, FormBase])
export class RichTextEditorUIComponent extends RichTextEditorUI implements IComponentBase {
    public formCompContext : any;
    public formContext : any;
    public declare tagObjects: any;
	declare afterPasteCleanup: any;
	declare aiResponseError: any;
	declare beforeAIPromptSend: any;
	declare beforeCommandExecute: any;
	declare beforeDialogClose: any;
	declare beforeDialogOpen: any;
	declare beforeFileDrop: any;
	declare beforeFileUpload: any;
	declare beforeKeyAction: any;
	declare beforePasteCleanup: any;
	declare beforeSidebarClose: any;
	declare beforeSidebarOpen: any;
	declare blur: any;
	declare change: any;
	declare commandExecuted: any;
	declare created: any;
	declare destroyed: any;
	declare documentExporting: any;
	declare fileRemoving: any;
	declare fileSelected: any;
	declare fileUploadFailed: any;
	declare fileUploadSuccess: any;
	declare fileUploading: any;
	declare focus: any;
	declare formatPainted: any;
	declare formatPainterStateChange: any;
	declare resizeStart: any;
	declare resizeStop: any;
	declare resizing: any;
	declare selectionChanged: any;
	declare wordImporting: any;
	public declare valueChange: any;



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
        
        this.formCompContext.ngAfterContentChecked(this);
    }

    public declare registerEvents: (eventList: string[]) => void;
    public declare addTwoWay: (propList: string[]) => void;
}


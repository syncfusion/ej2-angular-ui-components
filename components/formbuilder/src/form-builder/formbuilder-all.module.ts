import { NgModule, ValueProvider } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToolboxItemSettingDirective, ToolboxItemSettingsDirective } from './toolboxitems.directive';
import { FormBuilderComponent } from './formbuilder.component';
import { FormBuilderModule } from './formbuilder.module';
import {InlineEditing, AIAssistance} from '@syncfusion/ej2-form-builder'


export const InlineEditingService: ValueProvider = { provide: 'Form-BuilderInlineEditing', useValue: InlineEditing};
export const AIAssistanceService: ValueProvider = { provide: 'Form-BuilderAIAssistance', useValue: AIAssistance};

/**
 * NgModule definition for the FormBuilder component with providers.
 */
@NgModule({
    imports: [CommonModule, FormBuilderModule],
    exports: [
        FormBuilderModule
    ],
    providers:[
        InlineEditingService,
        AIAssistanceService
    ]
})
export class FormBuilderAllModule { }
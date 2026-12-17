import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ItemDirective, ItemsDirective } from './items.directive';
import { EmojiPickerComponent } from './emojipicker.component';

const EMOJIPICKER_DIRECTIVES = [
    EmojiPickerComponent,
        ItemDirective,
        ItemsDirective
];

/**
 * NgModule definition for the EmojiPicker component.
 * Re-exports standalone EmojiPicker component and directives so existing apps can keep using:
 * `imports: [EmojiPickerModule]`
 */
@NgModule({
    imports: [CommonModule, ...EMOJIPICKER_DIRECTIVES],
    exports: [...EMOJIPICKER_DIRECTIVES]
})
export class EmojiPickerModule { }
import { Component, ElementRef, ViewContainerRef, Renderer2, Injector, ChangeDetectionStrategy, QueryList, ValueProvider, ContentChild } from '@angular/core';
import { ComponentBase, ComponentMixins, IComponentBase, applyMixins, PropertyCollectionInfo, setValue } from '@syncfusion/ej2-angular-base';
import { AIAssistView } from '@syncfusion/ej2-interactive-chat';
import { Template } from '@syncfusion/ej2-angular-base';
import { ViewsDirective } from './views.directive';

export const inputs: string[] = ['activeConversationId','activeView','agentModeSettings','agents','allowConversationBranching','allowConversationExport','allowCustomConnectors','allowMessageQueue','allowTemporaryChat','allowToolArgumentEditing','askUser','assistantIcon','assistantName','attachmentSettings','autoHideMessageToolbar','bannerTemplate','budgetSettings','clientActions','colorScheme','composerTools','confirmExternalLinks','connectivityCheck','connectors','contextWindowSettings','conversationHistory','conversationStorage','cssClass','disclaimerContent','enableAttachments','enableFeedback','enablePermissionMode','enablePersistence','enableRtl','enableScrollToBottom','enableStreaming','enableSystemNotifications','followUpSuggestions','footerTemplate','footerToolbarSettings','generativeUi','getAuthToken','height','imageGeneration','instructions','layout','libraryLoaders','locale','maxTokens','maxToolRounds','mcpServers','models','notifyOnBackgroundCompletion','persistenceAdapter','planning','prompt','promptIconCss','promptItemTemplate','promptMaxLength','promptPlaceholder','promptSuggestionItemTemplate','promptSuggestions','promptSuggestionsHeader','promptToolbarSettings','prompts','provider','providers','reasoning','reasoningEffort','redactSensitiveData','responseAnimationTemplate','responseItemTemplate','responseToolbarSettings','selectedModel','serverUrl','showCheckpoints','showCitations','showClearButton','showConversationHistory','showDisclaimer','showFollowUpSuggestions','showHeader','showPlanProgress','showReasoning','showResponseAvatar','showResponseMetrics','showToolCalls','skills','speechToTextSettings','steering','subAgents','temperature','textToSpeechSettings','toolResultTemplates','toolbarSettings','tools','topK','trustedLinkDomains','uiTemplates','user','views','voiceSettings','webSearch','width'];
export const outputs: string[] = ['agentActivity','agentModeChange','assistEvent','attachmentRemoved','attachmentRemoving','attachmentUploadFailure','attachmentUploadSuccess','beforeAttachmentUpload','budgetExceeded','checkpointRestore','conversationChanged','conversationForked','conversationSave','conversationsCleared','created','customConnectorAdd','diffDecision','mentionSelect','messageQueued','messageSend','modelChange','planChanged','promptChanged','promptRequest','questionAnswered','responseComplete','responseError','responseFeedback','responseStart','steerRequest','stopRespondingClick','toolApproval','uiAction','viewChange','voiceModeChange','activeConversationIdChange','selectedModelChange','activeViewChange'];
export const twoWays: string[] = ['activeConversationId', 'selectedModel', 'activeView'];

/**
 * Represents the Essential JS 2 Angular AIAssistView Component.
 * ```html
 * <ejs-aiassistview></ejs-aiassistview>
 * ```
 */
@Component({
    selector: '[ejs-aiassistview], ejs-aiassistview',
    inputs: inputs,
    outputs: outputs,
    template: `<ng-content ></ng-content>`,
    changeDetection: ChangeDetectionStrategy.OnPush,
    standalone: true,
    queries: {
        childViews: new ContentChild(ViewsDirective),
        bannerTemplate: new ContentChild('bannerTemplate'),
        promptItemTemplate: new ContentChild('promptItemTemplate'),
        responseItemTemplate: new ContentChild('responseItemTemplate'),
        responseAnimationTemplate: new ContentChild('responseAnimationTemplate'),
        promptSuggestionItemTemplate: new ContentChild('promptSuggestionItemTemplate'),
        footerTemplate: new ContentChild('footerTemplate')
    }
})
@ComponentMixins([ComponentBase])
export class AIAssistViewComponent extends AIAssistView implements IComponentBase {
    public declare containerContext : any;
    public declare tagObjects: any;
	declare agentActivity: any;
	declare agentModeChange: any;
	declare assistEvent: any;
	declare attachmentRemoved: any;
	declare attachmentRemoving: any;
	declare attachmentUploadFailure: any;
	declare attachmentUploadSuccess: any;
	declare beforeAttachmentUpload: any;
	declare budgetExceeded: any;
	declare checkpointRestore: any;
	declare conversationChanged: any;
	declare conversationForked: any;
	declare conversationSave: any;
	declare conversationsCleared: any;
	declare created: any;
	declare customConnectorAdd: any;
	declare diffDecision: any;
	declare mentionSelect: any;
	declare messageQueued: any;
	declare messageSend: any;
	declare modelChange: any;
	declare planChanged: any;
	declare promptChanged: any;
	declare promptRequest: any;
	declare questionAnswered: any;
	declare responseComplete: any;
	declare responseError: any;
	declare responseFeedback: any;
	declare responseStart: any;
	declare steerRequest: any;
	declare stopRespondingClick: any;
	declare toolApproval: any;
	declare uiAction: any;
	declare viewChange: any;
	declare voiceModeChange: any;
	declare activeConversationIdChange: any;
	declare selectedModelChange: any;
	public declare activeViewChange: any;
    public declare childViews: QueryList<ViewsDirective>;
    public tags: string[] = ['views'];

    constructor(private ngEle: ElementRef, private srenderer: Renderer2, private viewContainerRef:ViewContainerRef, private injector: Injector) {
        super();
        this.element = this.ngEle.nativeElement;
        this.injectedModules = this.injectedModules || [];

        this.registerEvents(outputs);
        this.addTwoWay.call(this, twoWays);
        setValue('currentInstance', this, this.viewContainerRef);
        this.containerContext  = new ComponentBase();
    }

    public ngOnInit() {
        this.containerContext.ngOnInit(this);
    }

    public ngAfterViewInit(): void {
        this.containerContext.ngAfterViewInit(this);
    }

    public ngOnDestroy(): void {
        this.containerContext.ngOnDestroy(this);
    }

    public ngAfterContentChecked(): void {
        this.tagObjects[0].instance = this.childViews;
        this.containerContext.ngAfterContentChecked(this);
    }

    public declare registerEvents: (eventList: string[]) => void;
    public declare addTwoWay: (propList: string[]) => void;
}
Template()(AIAssistViewComponent.prototype, 'bannerTemplate');
Template()(AIAssistViewComponent.prototype, 'promptItemTemplate');
Template()(AIAssistViewComponent.prototype, 'responseItemTemplate');
Template()(AIAssistViewComponent.prototype, 'responseAnimationTemplate');
Template()(AIAssistViewComponent.prototype, 'promptSuggestionItemTemplate');
Template()(AIAssistViewComponent.prototype, 'footerTemplate');


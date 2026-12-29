export default {
    code: [
        {
            selector:
                'Literal[value=/^\\s*(?:#(?:[a-f0-9]{3,4}|[a-f0-9]{6}|[a-f0-9]{8})\\s*$|(?:rgb|rgba|hsl|hsla|hwb|lab|lch|oklab|oklch|color|color-mix|device-cmyk|light-dark)\\()/i]:not(BinaryExpression[operator=/^(?:===|!==|==|!=|<|<=|>|>=)$/] > Literal,MemberExpression > Literal.property,Property > Literal.key,TSLiteralType > Literal)',
            message: 'Lire le rôle dans le mode courant.',
        },
        {
            selector:
                'TemplateElement[value.cooked=/^\\s*(?:#(?:[a-f0-9]{3,4}|[a-f0-9]{6}|[a-f0-9]{8})\\s*$|(?:rgb|rgba|hsl|hsla|hwb|lab|lch|oklab|oklch|color|color-mix|device-cmyk|light-dark)\\()/i]:not(:matches(BinaryExpression[operator=/^(?:===|!==|==|!=|<|<=|>|>=)$/] > TemplateLiteral,MemberExpression > TemplateLiteral.property,Property > TemplateLiteral.key,TSLiteralType > TemplateLiteral) > TemplateElement)',
            message: 'Lire le rôle dans le mode courant.',
        },
        {
            selector:
                ':matches(Property:matches([key.name=/^(?:-moz-border-bottom-colors|MozBorderBottomColors|-moz-border-left-colors|MozBorderLeftColors|-moz-border-right-colors|MozBorderRightColors|-moz-border-top-colors|MozBorderTopColors|-ms-scrollbar-3dlight-color|MsScrollbar-3dlightColor|-ms-scrollbar-arrow-color|MsScrollbarArrowColor|-ms-scrollbar-base-color|MsScrollbarBaseColor|-ms-scrollbar-darkshadow-color|MsScrollbarDarkshadowColor|-ms-scrollbar-face-color|MsScrollbarFaceColor|-ms-scrollbar-highlight-color|MsScrollbarHighlightColor|-ms-scrollbar-shadow-color|MsScrollbarShadowColor|-ms-scrollbar-track-color|MsScrollbarTrackColor|-webkit-border-before|WebkitBorderBefore|-webkit-border-before-color|WebkitBorderBeforeColor|-webkit-tap-highlight-color|WebkitTapHighlightColor|-webkit-text-fill-color|WebkitTextFillColor|-webkit-text-stroke|WebkitTextStroke|-webkit-text-stroke-color|WebkitTextStrokeColor|accent-color|accentColor|background|background-color|backgroundColor|border|border-block|borderBlock|border-block-color|borderBlockColor|border-block-end|borderBlockEnd|border-block-end-color|borderBlockEndColor|border-block-start|borderBlockStart|border-block-start-color|borderBlockStartColor|border-bottom|borderBottom|border-bottom-color|borderBottomColor|border-color|borderColor|border-inline|borderInline|border-inline-color|borderInlineColor|border-inline-end|borderInlineEnd|border-inline-end-color|borderInlineEndColor|border-inline-start|borderInlineStart|border-inline-start-color|borderInlineStartColor|border-left|borderLeft|border-left-color|borderLeftColor|border-right|borderRight|border-right-color|borderRightColor|border-top|borderTop|border-top-color|borderTopColor|caret|caret-color|caretColor|color|column-rule|columnRule|column-rule-color|columnRuleColor|fill|flood-color|floodColor|lighting-color|lightingColor|outline|outline-color|outlineColor|stop-color|stopColor|stroke|stroke-color|strokeColor|text-decoration|textDecoration|text-decoration-color|textDecorationColor|text-emphasis|textEmphasis|text-emphasis-color|textEmphasisColor|(?:fill|stroke)Style|[\\w-]*(?:colou?r|couleur|palette)s?)$/i],[key.value=/^(?:-moz-border-bottom-colors|MozBorderBottomColors|-moz-border-left-colors|MozBorderLeftColors|-moz-border-right-colors|MozBorderRightColors|-moz-border-top-colors|MozBorderTopColors|-ms-scrollbar-3dlight-color|MsScrollbar-3dlightColor|-ms-scrollbar-arrow-color|MsScrollbarArrowColor|-ms-scrollbar-base-color|MsScrollbarBaseColor|-ms-scrollbar-darkshadow-color|MsScrollbarDarkshadowColor|-ms-scrollbar-face-color|MsScrollbarFaceColor|-ms-scrollbar-highlight-color|MsScrollbarHighlightColor|-ms-scrollbar-shadow-color|MsScrollbarShadowColor|-ms-scrollbar-track-color|MsScrollbarTrackColor|-webkit-border-before|WebkitBorderBefore|-webkit-border-before-color|WebkitBorderBeforeColor|-webkit-tap-highlight-color|WebkitTapHighlightColor|-webkit-text-fill-color|WebkitTextFillColor|-webkit-text-stroke|WebkitTextStroke|-webkit-text-stroke-color|WebkitTextStrokeColor|accent-color|accentColor|background|background-color|backgroundColor|border|border-block|borderBlock|border-block-color|borderBlockColor|border-block-end|borderBlockEnd|border-block-end-color|borderBlockEndColor|border-block-start|borderBlockStart|border-block-start-color|borderBlockStartColor|border-bottom|borderBottom|border-bottom-color|borderBottomColor|border-color|borderColor|border-inline|borderInline|border-inline-color|borderInlineColor|border-inline-end|borderInlineEnd|border-inline-end-color|borderInlineEndColor|border-inline-start|borderInlineStart|border-inline-start-color|borderInlineStartColor|border-left|borderLeft|border-left-color|borderLeftColor|border-right|borderRight|border-right-color|borderRightColor|border-top|borderTop|border-top-color|borderTopColor|caret|caret-color|caretColor|color|column-rule|columnRule|column-rule-color|columnRuleColor|fill|flood-color|floodColor|lighting-color|lightingColor|outline|outline-color|outlineColor|stop-color|stopColor|stroke|stroke-color|strokeColor|text-decoration|textDecoration|text-decoration-color|textDecorationColor|text-emphasis|textEmphasis|text-emphasis-color|textEmphasisColor|(?:fill|stroke)Style|[\\w-]*(?:colou?r|couleur|palette)s?)$/i]),PropertyDefinition[key.name=/^(?:-moz-border-bottom-colors|MozBorderBottomColors|-moz-border-left-colors|MozBorderLeftColors|-moz-border-right-colors|MozBorderRightColors|-moz-border-top-colors|MozBorderTopColors|-ms-scrollbar-3dlight-color|MsScrollbar-3dlightColor|-ms-scrollbar-arrow-color|MsScrollbarArrowColor|-ms-scrollbar-base-color|MsScrollbarBaseColor|-ms-scrollbar-darkshadow-color|MsScrollbarDarkshadowColor|-ms-scrollbar-face-color|MsScrollbarFaceColor|-ms-scrollbar-highlight-color|MsScrollbarHighlightColor|-ms-scrollbar-shadow-color|MsScrollbarShadowColor|-ms-scrollbar-track-color|MsScrollbarTrackColor|-webkit-border-before|WebkitBorderBefore|-webkit-border-before-color|WebkitBorderBeforeColor|-webkit-tap-highlight-color|WebkitTapHighlightColor|-webkit-text-fill-color|WebkitTextFillColor|-webkit-text-stroke|WebkitTextStroke|-webkit-text-stroke-color|WebkitTextStrokeColor|accent-color|accentColor|background|background-color|backgroundColor|border|border-block|borderBlock|border-block-color|borderBlockColor|border-block-end|borderBlockEnd|border-block-end-color|borderBlockEndColor|border-block-start|borderBlockStart|border-block-start-color|borderBlockStartColor|border-bottom|borderBottom|border-bottom-color|borderBottomColor|border-color|borderColor|border-inline|borderInline|border-inline-color|borderInlineColor|border-inline-end|borderInlineEnd|border-inline-end-color|borderInlineEndColor|border-inline-start|borderInlineStart|border-inline-start-color|borderInlineStartColor|border-left|borderLeft|border-left-color|borderLeftColor|border-right|borderRight|border-right-color|borderRightColor|border-top|borderTop|border-top-color|borderTopColor|caret|caret-color|caretColor|color|column-rule|columnRule|column-rule-color|columnRuleColor|fill|flood-color|floodColor|lighting-color|lightingColor|outline|outline-color|outlineColor|stop-color|stopColor|stroke|stroke-color|strokeColor|text-decoration|textDecoration|text-decoration-color|textDecorationColor|text-emphasis|textEmphasis|text-emphasis-color|textEmphasisColor|(?:fill|stroke)Style|[\\w-]*(?:colou?r|couleur|palette)s?)$/i],VariableDeclarator:matches([id.name=/^(?:-moz-border-bottom-colors|MozBorderBottomColors|-moz-border-left-colors|MozBorderLeftColors|-moz-border-right-colors|MozBorderRightColors|-moz-border-top-colors|MozBorderTopColors|-ms-scrollbar-3dlight-color|MsScrollbar-3dlightColor|-ms-scrollbar-arrow-color|MsScrollbarArrowColor|-ms-scrollbar-base-color|MsScrollbarBaseColor|-ms-scrollbar-darkshadow-color|MsScrollbarDarkshadowColor|-ms-scrollbar-face-color|MsScrollbarFaceColor|-ms-scrollbar-highlight-color|MsScrollbarHighlightColor|-ms-scrollbar-shadow-color|MsScrollbarShadowColor|-ms-scrollbar-track-color|MsScrollbarTrackColor|-webkit-border-before|WebkitBorderBefore|-webkit-border-before-color|WebkitBorderBeforeColor|-webkit-tap-highlight-color|WebkitTapHighlightColor|-webkit-text-fill-color|WebkitTextFillColor|-webkit-text-stroke|WebkitTextStroke|-webkit-text-stroke-color|WebkitTextStrokeColor|accent-color|accentColor|background|background-color|backgroundColor|border|border-block|borderBlock|border-block-color|borderBlockColor|border-block-end|borderBlockEnd|border-block-end-color|borderBlockEndColor|border-block-start|borderBlockStart|border-block-start-color|borderBlockStartColor|border-bottom|borderBottom|border-bottom-color|borderBottomColor|border-color|borderColor|border-inline|borderInline|border-inline-color|borderInlineColor|border-inline-end|borderInlineEnd|border-inline-end-color|borderInlineEndColor|border-inline-start|borderInlineStart|border-inline-start-color|borderInlineStartColor|border-left|borderLeft|border-left-color|borderLeftColor|border-right|borderRight|border-right-color|borderRightColor|border-top|borderTop|border-top-color|borderTopColor|caret|caret-color|caretColor|color|column-rule|columnRule|column-rule-color|columnRuleColor|fill|flood-color|floodColor|lighting-color|lightingColor|outline|outline-color|outlineColor|stop-color|stopColor|stroke|stroke-color|strokeColor|text-decoration|textDecoration|text-decoration-color|textDecorationColor|text-emphasis|textEmphasis|text-emphasis-color|textEmphasisColor|(?:fill|stroke)Style|[\\w-]*(?:colou?r|couleur|palette)s?)$/i],[id.elements.0.name=/^(?:-moz-border-bottom-colors|MozBorderBottomColors|-moz-border-left-colors|MozBorderLeftColors|-moz-border-right-colors|MozBorderRightColors|-moz-border-top-colors|MozBorderTopColors|-ms-scrollbar-3dlight-color|MsScrollbar-3dlightColor|-ms-scrollbar-arrow-color|MsScrollbarArrowColor|-ms-scrollbar-base-color|MsScrollbarBaseColor|-ms-scrollbar-darkshadow-color|MsScrollbarDarkshadowColor|-ms-scrollbar-face-color|MsScrollbarFaceColor|-ms-scrollbar-highlight-color|MsScrollbarHighlightColor|-ms-scrollbar-shadow-color|MsScrollbarShadowColor|-ms-scrollbar-track-color|MsScrollbarTrackColor|-webkit-border-before|WebkitBorderBefore|-webkit-border-before-color|WebkitBorderBeforeColor|-webkit-tap-highlight-color|WebkitTapHighlightColor|-webkit-text-fill-color|WebkitTextFillColor|-webkit-text-stroke|WebkitTextStroke|-webkit-text-stroke-color|WebkitTextStrokeColor|accent-color|accentColor|background|background-color|backgroundColor|border|border-block|borderBlock|border-block-color|borderBlockColor|border-block-end|borderBlockEnd|border-block-end-color|borderBlockEndColor|border-block-start|borderBlockStart|border-block-start-color|borderBlockStartColor|border-bottom|borderBottom|border-bottom-color|borderBottomColor|border-color|borderColor|border-inline|borderInline|border-inline-color|borderInlineColor|border-inline-end|borderInlineEnd|border-inline-end-color|borderInlineEndColor|border-inline-start|borderInlineStart|border-inline-start-color|borderInlineStartColor|border-left|borderLeft|border-left-color|borderLeftColor|border-right|borderRight|border-right-color|borderRightColor|border-top|borderTop|border-top-color|borderTopColor|caret|caret-color|caretColor|color|column-rule|columnRule|column-rule-color|columnRuleColor|fill|flood-color|floodColor|lighting-color|lightingColor|outline|outline-color|outlineColor|stop-color|stopColor|stroke|stroke-color|strokeColor|text-decoration|textDecoration|text-decoration-color|textDecorationColor|text-emphasis|textEmphasis|text-emphasis-color|textEmphasisColor|(?:fill|stroke)Style|[\\w-]*(?:colou?r|couleur|palette)s?)$/i]),AssignmentExpression:matches([left.name=/^(?:-moz-border-bottom-colors|MozBorderBottomColors|-moz-border-left-colors|MozBorderLeftColors|-moz-border-right-colors|MozBorderRightColors|-moz-border-top-colors|MozBorderTopColors|-ms-scrollbar-3dlight-color|MsScrollbar-3dlightColor|-ms-scrollbar-arrow-color|MsScrollbarArrowColor|-ms-scrollbar-base-color|MsScrollbarBaseColor|-ms-scrollbar-darkshadow-color|MsScrollbarDarkshadowColor|-ms-scrollbar-face-color|MsScrollbarFaceColor|-ms-scrollbar-highlight-color|MsScrollbarHighlightColor|-ms-scrollbar-shadow-color|MsScrollbarShadowColor|-ms-scrollbar-track-color|MsScrollbarTrackColor|-webkit-border-before|WebkitBorderBefore|-webkit-border-before-color|WebkitBorderBeforeColor|-webkit-tap-highlight-color|WebkitTapHighlightColor|-webkit-text-fill-color|WebkitTextFillColor|-webkit-text-stroke|WebkitTextStroke|-webkit-text-stroke-color|WebkitTextStrokeColor|accent-color|accentColor|background|background-color|backgroundColor|border|border-block|borderBlock|border-block-color|borderBlockColor|border-block-end|borderBlockEnd|border-block-end-color|borderBlockEndColor|border-block-start|borderBlockStart|border-block-start-color|borderBlockStartColor|border-bottom|borderBottom|border-bottom-color|borderBottomColor|border-color|borderColor|border-inline|borderInline|border-inline-color|borderInlineColor|border-inline-end|borderInlineEnd|border-inline-end-color|borderInlineEndColor|border-inline-start|borderInlineStart|border-inline-start-color|borderInlineStartColor|border-left|borderLeft|border-left-color|borderLeftColor|border-right|borderRight|border-right-color|borderRightColor|border-top|borderTop|border-top-color|borderTopColor|caret|caret-color|caretColor|color|column-rule|columnRule|column-rule-color|columnRuleColor|fill|flood-color|floodColor|lighting-color|lightingColor|outline|outline-color|outlineColor|stop-color|stopColor|stroke|stroke-color|strokeColor|text-decoration|textDecoration|text-decoration-color|textDecorationColor|text-emphasis|textEmphasis|text-emphasis-color|textEmphasisColor|(?:fill|stroke)Style|[\\w-]*(?:colou?r|couleur|palette)s?)$/i],[left.property.name=/^(?:-moz-border-bottom-colors|MozBorderBottomColors|-moz-border-left-colors|MozBorderLeftColors|-moz-border-right-colors|MozBorderRightColors|-moz-border-top-colors|MozBorderTopColors|-ms-scrollbar-3dlight-color|MsScrollbar-3dlightColor|-ms-scrollbar-arrow-color|MsScrollbarArrowColor|-ms-scrollbar-base-color|MsScrollbarBaseColor|-ms-scrollbar-darkshadow-color|MsScrollbarDarkshadowColor|-ms-scrollbar-face-color|MsScrollbarFaceColor|-ms-scrollbar-highlight-color|MsScrollbarHighlightColor|-ms-scrollbar-shadow-color|MsScrollbarShadowColor|-ms-scrollbar-track-color|MsScrollbarTrackColor|-webkit-border-before|WebkitBorderBefore|-webkit-border-before-color|WebkitBorderBeforeColor|-webkit-tap-highlight-color|WebkitTapHighlightColor|-webkit-text-fill-color|WebkitTextFillColor|-webkit-text-stroke|WebkitTextStroke|-webkit-text-stroke-color|WebkitTextStrokeColor|accent-color|accentColor|background|background-color|backgroundColor|border|border-block|borderBlock|border-block-color|borderBlockColor|border-block-end|borderBlockEnd|border-block-end-color|borderBlockEndColor|border-block-start|borderBlockStart|border-block-start-color|borderBlockStartColor|border-bottom|borderBottom|border-bottom-color|borderBottomColor|border-color|borderColor|border-inline|borderInline|border-inline-color|borderInlineColor|border-inline-end|borderInlineEnd|border-inline-end-color|borderInlineEndColor|border-inline-start|borderInlineStart|border-inline-start-color|borderInlineStartColor|border-left|borderLeft|border-left-color|borderLeftColor|border-right|borderRight|border-right-color|borderRightColor|border-top|borderTop|border-top-color|borderTopColor|caret|caret-color|caretColor|color|column-rule|columnRule|column-rule-color|columnRuleColor|fill|flood-color|floodColor|lighting-color|lightingColor|outline|outline-color|outlineColor|stop-color|stopColor|stroke|stroke-color|strokeColor|text-decoration|textDecoration|text-decoration-color|textDecorationColor|text-emphasis|textEmphasis|text-emphasis-color|textEmphasisColor|(?:fill|stroke)Style|[\\w-]*(?:colou?r|couleur|palette)s?)$/i],[left.property.value=/^(?:-moz-border-bottom-colors|MozBorderBottomColors|-moz-border-left-colors|MozBorderLeftColors|-moz-border-right-colors|MozBorderRightColors|-moz-border-top-colors|MozBorderTopColors|-ms-scrollbar-3dlight-color|MsScrollbar-3dlightColor|-ms-scrollbar-arrow-color|MsScrollbarArrowColor|-ms-scrollbar-base-color|MsScrollbarBaseColor|-ms-scrollbar-darkshadow-color|MsScrollbarDarkshadowColor|-ms-scrollbar-face-color|MsScrollbarFaceColor|-ms-scrollbar-highlight-color|MsScrollbarHighlightColor|-ms-scrollbar-shadow-color|MsScrollbarShadowColor|-ms-scrollbar-track-color|MsScrollbarTrackColor|-webkit-border-before|WebkitBorderBefore|-webkit-border-before-color|WebkitBorderBeforeColor|-webkit-tap-highlight-color|WebkitTapHighlightColor|-webkit-text-fill-color|WebkitTextFillColor|-webkit-text-stroke|WebkitTextStroke|-webkit-text-stroke-color|WebkitTextStrokeColor|accent-color|accentColor|background|background-color|backgroundColor|border|border-block|borderBlock|border-block-color|borderBlockColor|border-block-end|borderBlockEnd|border-block-end-color|borderBlockEndColor|border-block-start|borderBlockStart|border-block-start-color|borderBlockStartColor|border-bottom|borderBottom|border-bottom-color|borderBottomColor|border-color|borderColor|border-inline|borderInline|border-inline-color|borderInlineColor|border-inline-end|borderInlineEnd|border-inline-end-color|borderInlineEndColor|border-inline-start|borderInlineStart|border-inline-start-color|borderInlineStartColor|border-left|borderLeft|border-left-color|borderLeftColor|border-right|borderRight|border-right-color|borderRightColor|border-top|borderTop|border-top-color|borderTopColor|caret|caret-color|caretColor|color|column-rule|columnRule|column-rule-color|columnRuleColor|fill|flood-color|floodColor|lighting-color|lightingColor|outline|outline-color|outlineColor|stop-color|stopColor|stroke|stroke-color|strokeColor|text-decoration|textDecoration|text-decoration-color|textDecorationColor|text-emphasis|textEmphasis|text-emphasis-color|textEmphasisColor|(?:fill|stroke)Style|[\\w-]*(?:colou?r|couleur|palette)s?)$/i]),AssignmentPattern[left.name=/^(?:-moz-border-bottom-colors|MozBorderBottomColors|-moz-border-left-colors|MozBorderLeftColors|-moz-border-right-colors|MozBorderRightColors|-moz-border-top-colors|MozBorderTopColors|-ms-scrollbar-3dlight-color|MsScrollbar-3dlightColor|-ms-scrollbar-arrow-color|MsScrollbarArrowColor|-ms-scrollbar-base-color|MsScrollbarBaseColor|-ms-scrollbar-darkshadow-color|MsScrollbarDarkshadowColor|-ms-scrollbar-face-color|MsScrollbarFaceColor|-ms-scrollbar-highlight-color|MsScrollbarHighlightColor|-ms-scrollbar-shadow-color|MsScrollbarShadowColor|-ms-scrollbar-track-color|MsScrollbarTrackColor|-webkit-border-before|WebkitBorderBefore|-webkit-border-before-color|WebkitBorderBeforeColor|-webkit-tap-highlight-color|WebkitTapHighlightColor|-webkit-text-fill-color|WebkitTextFillColor|-webkit-text-stroke|WebkitTextStroke|-webkit-text-stroke-color|WebkitTextStrokeColor|accent-color|accentColor|background|background-color|backgroundColor|border|border-block|borderBlock|border-block-color|borderBlockColor|border-block-end|borderBlockEnd|border-block-end-color|borderBlockEndColor|border-block-start|borderBlockStart|border-block-start-color|borderBlockStartColor|border-bottom|borderBottom|border-bottom-color|borderBottomColor|border-color|borderColor|border-inline|borderInline|border-inline-color|borderInlineColor|border-inline-end|borderInlineEnd|border-inline-end-color|borderInlineEndColor|border-inline-start|borderInlineStart|border-inline-start-color|borderInlineStartColor|border-left|borderLeft|border-left-color|borderLeftColor|border-right|borderRight|border-right-color|borderRightColor|border-top|borderTop|border-top-color|borderTopColor|caret|caret-color|caretColor|color|column-rule|columnRule|column-rule-color|columnRuleColor|fill|flood-color|floodColor|lighting-color|lightingColor|outline|outline-color|outlineColor|stop-color|stopColor|stroke|stroke-color|strokeColor|text-decoration|textDecoration|text-decoration-color|textDecorationColor|text-emphasis|textEmphasis|text-emphasis-color|textEmphasisColor|(?:fill|stroke)Style|[\\w-]*(?:colou?r|couleur|palette)s?)$/i],JSXAttribute[name.name=/^(?:-moz-border-bottom-colors|MozBorderBottomColors|-moz-border-left-colors|MozBorderLeftColors|-moz-border-right-colors|MozBorderRightColors|-moz-border-top-colors|MozBorderTopColors|-ms-scrollbar-3dlight-color|MsScrollbar-3dlightColor|-ms-scrollbar-arrow-color|MsScrollbarArrowColor|-ms-scrollbar-base-color|MsScrollbarBaseColor|-ms-scrollbar-darkshadow-color|MsScrollbarDarkshadowColor|-ms-scrollbar-face-color|MsScrollbarFaceColor|-ms-scrollbar-highlight-color|MsScrollbarHighlightColor|-ms-scrollbar-shadow-color|MsScrollbarShadowColor|-ms-scrollbar-track-color|MsScrollbarTrackColor|-webkit-border-before|WebkitBorderBefore|-webkit-border-before-color|WebkitBorderBeforeColor|-webkit-tap-highlight-color|WebkitTapHighlightColor|-webkit-text-fill-color|WebkitTextFillColor|-webkit-text-stroke|WebkitTextStroke|-webkit-text-stroke-color|WebkitTextStrokeColor|accent-color|accentColor|background|background-color|backgroundColor|border|border-block|borderBlock|border-block-color|borderBlockColor|border-block-end|borderBlockEnd|border-block-end-color|borderBlockEndColor|border-block-start|borderBlockStart|border-block-start-color|borderBlockStartColor|border-bottom|borderBottom|border-bottom-color|borderBottomColor|border-color|borderColor|border-inline|borderInline|border-inline-color|borderInlineColor|border-inline-end|borderInlineEnd|border-inline-end-color|borderInlineEndColor|border-inline-start|borderInlineStart|border-inline-start-color|borderInlineStartColor|border-left|borderLeft|border-left-color|borderLeftColor|border-right|borderRight|border-right-color|borderRightColor|border-top|borderTop|border-top-color|borderTopColor|caret|caret-color|caretColor|color|column-rule|columnRule|column-rule-color|columnRuleColor|fill|flood-color|floodColor|lighting-color|lightingColor|outline|outline-color|outlineColor|stop-color|stopColor|stroke|stroke-color|strokeColor|text-decoration|textDecoration|text-decoration-color|textDecorationColor|text-emphasis|textEmphasis|text-emphasis-color|textEmphasisColor|(?:fill|stroke)Style|[\\w-]*(?:colou?r|couleur|palette)s?)$/i],CallExpression:matches([callee.name=/(?:colou?r|couleur|palette)/i],[callee.property.name=/(?:colou?r|couleur|palette)/i])) Literal[value=/^\\s*(?:-moz-activehyperlinktext|-moz-buttondefault|-moz-buttonhoverface|-moz-buttonhovertext|-moz-cellhighlight|-moz-cellhighlighttext|-moz-combobox|-moz-comboboxtext|-moz-default-background-color|-moz-default-color|-moz-dialog|-moz-dialogtext|-moz-dragtargetzone|-moz-eventreerow|-moz-field|-moz-fieldtext|-moz-html-cellhighlight|-moz-html-cellhighlighttext|-moz-hyperlinktext|-moz-mac-accentdarkestshadow|-moz-mac-accentdarkshadow|-moz-mac-accentface|-moz-mac-accentlightesthighlight|-moz-mac-accentlightshadow|-moz-mac-accentregularhighlight|-moz-mac-accentregularshadow|-moz-mac-chrome-active|-moz-mac-chrome-inactive|-moz-mac-focusring|-moz-mac-menuselect|-moz-mac-menushadow|-moz-mac-menutextselect|-moz-menubarhovertext|-moz-menubartext|-moz-menuhover|-moz-menuhovertext|-moz-nativehyperlinktext|-moz-oddtreerow|-moz-visitedhyperlinktext|-moz-win-communicationstext|-moz-win-mediatext|-webkit-activelink|-webkit-focus-ring-color|-webkit-link|-webkit-text|accentcolor|accentcolortext|activeborder|activecaption|activetext|aliceblue|antiquewhite|appworkspace|aqua|aquamarine|azure|background|beige|bisque|black|blanchedalmond|blue|blueviolet|brown|burlywood|buttonborder|buttonface|buttonhighlight|buttonshadow|buttontext|cadetblue|canvas|canvastext|captiontext|chartreuse|chocolate|coral|cornflowerblue|cornsilk|crimson|cyan|darkblue|darkcyan|darkgoldenrod|darkgray|darkgreen|darkgrey|darkkhaki|darkmagenta|darkolivegreen|darkorange|darkorchid|darkred|darksalmon|darkseagreen|darkslateblue|darkslategray|darkslategrey|darkturquoise|darkviolet|deeppink|deepskyblue|dimgray|dimgrey|dodgerblue|field|fieldtext|firebrick|floralwhite|forestgreen|fuchsia|gainsboro|ghostwhite|gold|goldenrod|gray|graytext|green|greenyellow|grey|highlight|highlighttext|honeydew|hotpink|inactiveborder|inactivecaption|inactivecaptiontext|indianred|indigo|infobackground|infotext|ivory|khaki|lavender|lavenderblush|lawngreen|lemonchiffon|lightblue|lightcoral|lightcyan|lightgoldenrodyellow|lightgray|lightgreen|lightgrey|lightpink|lightsalmon|lightseagreen|lightskyblue|lightslategray|lightslategrey|lightsteelblue|lightyellow|lime|limegreen|linen|linktext|magenta|mark|marktext|maroon|mediumaquamarine|mediumblue|mediumorchid|mediumpurple|mediumseagreen|mediumslateblue|mediumspringgreen|mediumturquoise|mediumvioletred|menu|menutext|midnightblue|mintcream|mistyrose|moccasin|navajowhite|navy|oldlace|olive|olivedrab|orange|orangered|orchid|palegoldenrod|palegreen|paleturquoise|palevioletred|papayawhip|peachpuff|peru|pink|plum|powderblue|purple|rebeccapurple|red|rosybrown|royalblue|saddlebrown|salmon|sandybrown|scrollbar|seagreen|seashell|selecteditem|selecteditemtext|sienna|silver|skyblue|slateblue|slategray|slategrey|snow|springgreen|steelblue|tan|teal|thistle|threeddarkshadow|threedface|threedhighlight|threedlightshadow|threedshadow|tomato|turquoise|violet|visitedtext|wheat|white|whitesmoke|window|windowframe|windowtext|yellow|yellowgreen)\\s*$/i]:not(:matches(Property:matches([key.name=/^(?:-moz-border-bottom-colors|MozBorderBottomColors|-moz-border-left-colors|MozBorderLeftColors|-moz-border-right-colors|MozBorderRightColors|-moz-border-top-colors|MozBorderTopColors|-ms-scrollbar-3dlight-color|MsScrollbar-3dlightColor|-ms-scrollbar-arrow-color|MsScrollbarArrowColor|-ms-scrollbar-base-color|MsScrollbarBaseColor|-ms-scrollbar-darkshadow-color|MsScrollbarDarkshadowColor|-ms-scrollbar-face-color|MsScrollbarFaceColor|-ms-scrollbar-highlight-color|MsScrollbarHighlightColor|-ms-scrollbar-shadow-color|MsScrollbarShadowColor|-ms-scrollbar-track-color|MsScrollbarTrackColor|-webkit-border-before|WebkitBorderBefore|-webkit-border-before-color|WebkitBorderBeforeColor|-webkit-tap-highlight-color|WebkitTapHighlightColor|-webkit-text-fill-color|WebkitTextFillColor|-webkit-text-stroke|WebkitTextStroke|-webkit-text-stroke-color|WebkitTextStrokeColor|accent-color|accentColor|background|background-color|backgroundColor|border|border-block|borderBlock|border-block-color|borderBlockColor|border-block-end|borderBlockEnd|border-block-end-color|borderBlockEndColor|border-block-start|borderBlockStart|border-block-start-color|borderBlockStartColor|border-bottom|borderBottom|border-bottom-color|borderBottomColor|border-color|borderColor|border-inline|borderInline|border-inline-color|borderInlineColor|border-inline-end|borderInlineEnd|border-inline-end-color|borderInlineEndColor|border-inline-start|borderInlineStart|border-inline-start-color|borderInlineStartColor|border-left|borderLeft|border-left-color|borderLeftColor|border-right|borderRight|border-right-color|borderRightColor|border-top|borderTop|border-top-color|borderTopColor|caret|caret-color|caretColor|color|column-rule|columnRule|column-rule-color|columnRuleColor|fill|flood-color|floodColor|lighting-color|lightingColor|outline|outline-color|outlineColor|stop-color|stopColor|stroke|stroke-color|strokeColor|text-decoration|textDecoration|text-decoration-color|textDecorationColor|text-emphasis|textEmphasis|text-emphasis-color|textEmphasisColor|(?:fill|stroke)Style|[\\w-]*(?:colou?r|couleur|palette)s?)$/i],[key.value=/^(?:-moz-border-bottom-colors|MozBorderBottomColors|-moz-border-left-colors|MozBorderLeftColors|-moz-border-right-colors|MozBorderRightColors|-moz-border-top-colors|MozBorderTopColors|-ms-scrollbar-3dlight-color|MsScrollbar-3dlightColor|-ms-scrollbar-arrow-color|MsScrollbarArrowColor|-ms-scrollbar-base-color|MsScrollbarBaseColor|-ms-scrollbar-darkshadow-color|MsScrollbarDarkshadowColor|-ms-scrollbar-face-color|MsScrollbarFaceColor|-ms-scrollbar-highlight-color|MsScrollbarHighlightColor|-ms-scrollbar-shadow-color|MsScrollbarShadowColor|-ms-scrollbar-track-color|MsScrollbarTrackColor|-webkit-border-before|WebkitBorderBefore|-webkit-border-before-color|WebkitBorderBeforeColor|-webkit-tap-highlight-color|WebkitTapHighlightColor|-webkit-text-fill-color|WebkitTextFillColor|-webkit-text-stroke|WebkitTextStroke|-webkit-text-stroke-color|WebkitTextStrokeColor|accent-color|accentColor|background|background-color|backgroundColor|border|border-block|borderBlock|border-block-color|borderBlockColor|border-block-end|borderBlockEnd|border-block-end-color|borderBlockEndColor|border-block-start|borderBlockStart|border-block-start-color|borderBlockStartColor|border-bottom|borderBottom|border-bottom-color|borderBottomColor|border-color|borderColor|border-inline|borderInline|border-inline-color|borderInlineColor|border-inline-end|borderInlineEnd|border-inline-end-color|borderInlineEndColor|border-inline-start|borderInlineStart|border-inline-start-color|borderInlineStartColor|border-left|borderLeft|border-left-color|borderLeftColor|border-right|borderRight|border-right-color|borderRightColor|border-top|borderTop|border-top-color|borderTopColor|caret|caret-color|caretColor|color|column-rule|columnRule|column-rule-color|columnRuleColor|fill|flood-color|floodColor|lighting-color|lightingColor|outline|outline-color|outlineColor|stop-color|stopColor|stroke|stroke-color|strokeColor|text-decoration|textDecoration|text-decoration-color|textDecorationColor|text-emphasis|textEmphasis|text-emphasis-color|textEmphasisColor|(?:fill|stroke)Style|[\\w-]*(?:colou?r|couleur|palette)s?)$/i]),PropertyDefinition[key.name=/^(?:-moz-border-bottom-colors|MozBorderBottomColors|-moz-border-left-colors|MozBorderLeftColors|-moz-border-right-colors|MozBorderRightColors|-moz-border-top-colors|MozBorderTopColors|-ms-scrollbar-3dlight-color|MsScrollbar-3dlightColor|-ms-scrollbar-arrow-color|MsScrollbarArrowColor|-ms-scrollbar-base-color|MsScrollbarBaseColor|-ms-scrollbar-darkshadow-color|MsScrollbarDarkshadowColor|-ms-scrollbar-face-color|MsScrollbarFaceColor|-ms-scrollbar-highlight-color|MsScrollbarHighlightColor|-ms-scrollbar-shadow-color|MsScrollbarShadowColor|-ms-scrollbar-track-color|MsScrollbarTrackColor|-webkit-border-before|WebkitBorderBefore|-webkit-border-before-color|WebkitBorderBeforeColor|-webkit-tap-highlight-color|WebkitTapHighlightColor|-webkit-text-fill-color|WebkitTextFillColor|-webkit-text-stroke|WebkitTextStroke|-webkit-text-stroke-color|WebkitTextStrokeColor|accent-color|accentColor|background|background-color|backgroundColor|border|border-block|borderBlock|border-block-color|borderBlockColor|border-block-end|borderBlockEnd|border-block-end-color|borderBlockEndColor|border-block-start|borderBlockStart|border-block-start-color|borderBlockStartColor|border-bottom|borderBottom|border-bottom-color|borderBottomColor|border-color|borderColor|border-inline|borderInline|border-inline-color|borderInlineColor|border-inline-end|borderInlineEnd|border-inline-end-color|borderInlineEndColor|border-inline-start|borderInlineStart|border-inline-start-color|borderInlineStartColor|border-left|borderLeft|border-left-color|borderLeftColor|border-right|borderRight|border-right-color|borderRightColor|border-top|borderTop|border-top-color|borderTopColor|caret|caret-color|caretColor|color|column-rule|columnRule|column-rule-color|columnRuleColor|fill|flood-color|floodColor|lighting-color|lightingColor|outline|outline-color|outlineColor|stop-color|stopColor|stroke|stroke-color|strokeColor|text-decoration|textDecoration|text-decoration-color|textDecorationColor|text-emphasis|textEmphasis|text-emphasis-color|textEmphasisColor|(?:fill|stroke)Style|[\\w-]*(?:colou?r|couleur|palette)s?)$/i],VariableDeclarator:matches([id.name=/^(?:-moz-border-bottom-colors|MozBorderBottomColors|-moz-border-left-colors|MozBorderLeftColors|-moz-border-right-colors|MozBorderRightColors|-moz-border-top-colors|MozBorderTopColors|-ms-scrollbar-3dlight-color|MsScrollbar-3dlightColor|-ms-scrollbar-arrow-color|MsScrollbarArrowColor|-ms-scrollbar-base-color|MsScrollbarBaseColor|-ms-scrollbar-darkshadow-color|MsScrollbarDarkshadowColor|-ms-scrollbar-face-color|MsScrollbarFaceColor|-ms-scrollbar-highlight-color|MsScrollbarHighlightColor|-ms-scrollbar-shadow-color|MsScrollbarShadowColor|-ms-scrollbar-track-color|MsScrollbarTrackColor|-webkit-border-before|WebkitBorderBefore|-webkit-border-before-color|WebkitBorderBeforeColor|-webkit-tap-highlight-color|WebkitTapHighlightColor|-webkit-text-fill-color|WebkitTextFillColor|-webkit-text-stroke|WebkitTextStroke|-webkit-text-stroke-color|WebkitTextStrokeColor|accent-color|accentColor|background|background-color|backgroundColor|border|border-block|borderBlock|border-block-color|borderBlockColor|border-block-end|borderBlockEnd|border-block-end-color|borderBlockEndColor|border-block-start|borderBlockStart|border-block-start-color|borderBlockStartColor|border-bottom|borderBottom|border-bottom-color|borderBottomColor|border-color|borderColor|border-inline|borderInline|border-inline-color|borderInlineColor|border-inline-end|borderInlineEnd|border-inline-end-color|borderInlineEndColor|border-inline-start|borderInlineStart|border-inline-start-color|borderInlineStartColor|border-left|borderLeft|border-left-color|borderLeftColor|border-right|borderRight|border-right-color|borderRightColor|border-top|borderTop|border-top-color|borderTopColor|caret|caret-color|caretColor|color|column-rule|columnRule|column-rule-color|columnRuleColor|fill|flood-color|floodColor|lighting-color|lightingColor|outline|outline-color|outlineColor|stop-color|stopColor|stroke|stroke-color|strokeColor|text-decoration|textDecoration|text-decoration-color|textDecorationColor|text-emphasis|textEmphasis|text-emphasis-color|textEmphasisColor|(?:fill|stroke)Style|[\\w-]*(?:colou?r|couleur|palette)s?)$/i],[id.elements.0.name=/^(?:-moz-border-bottom-colors|MozBorderBottomColors|-moz-border-left-colors|MozBorderLeftColors|-moz-border-right-colors|MozBorderRightColors|-moz-border-top-colors|MozBorderTopColors|-ms-scrollbar-3dlight-color|MsScrollbar-3dlightColor|-ms-scrollbar-arrow-color|MsScrollbarArrowColor|-ms-scrollbar-base-color|MsScrollbarBaseColor|-ms-scrollbar-darkshadow-color|MsScrollbarDarkshadowColor|-ms-scrollbar-face-color|MsScrollbarFaceColor|-ms-scrollbar-highlight-color|MsScrollbarHighlightColor|-ms-scrollbar-shadow-color|MsScrollbarShadowColor|-ms-scrollbar-track-color|MsScrollbarTrackColor|-webkit-border-before|WebkitBorderBefore|-webkit-border-before-color|WebkitBorderBeforeColor|-webkit-tap-highlight-color|WebkitTapHighlightColor|-webkit-text-fill-color|WebkitTextFillColor|-webkit-text-stroke|WebkitTextStroke|-webkit-text-stroke-color|WebkitTextStrokeColor|accent-color|accentColor|background|background-color|backgroundColor|border|border-block|borderBlock|border-block-color|borderBlockColor|border-block-end|borderBlockEnd|border-block-end-color|borderBlockEndColor|border-block-start|borderBlockStart|border-block-start-color|borderBlockStartColor|border-bottom|borderBottom|border-bottom-color|borderBottomColor|border-color|borderColor|border-inline|borderInline|border-inline-color|borderInlineColor|border-inline-end|borderInlineEnd|border-inline-end-color|borderInlineEndColor|border-inline-start|borderInlineStart|border-inline-start-color|borderInlineStartColor|border-left|borderLeft|border-left-color|borderLeftColor|border-right|borderRight|border-right-color|borderRightColor|border-top|borderTop|border-top-color|borderTopColor|caret|caret-color|caretColor|color|column-rule|columnRule|column-rule-color|columnRuleColor|fill|flood-color|floodColor|lighting-color|lightingColor|outline|outline-color|outlineColor|stop-color|stopColor|stroke|stroke-color|strokeColor|text-decoration|textDecoration|text-decoration-color|textDecorationColor|text-emphasis|textEmphasis|text-emphasis-color|textEmphasisColor|(?:fill|stroke)Style|[\\w-]*(?:colou?r|couleur|palette)s?)$/i]),AssignmentExpression:matches([left.name=/^(?:-moz-border-bottom-colors|MozBorderBottomColors|-moz-border-left-colors|MozBorderLeftColors|-moz-border-right-colors|MozBorderRightColors|-moz-border-top-colors|MozBorderTopColors|-ms-scrollbar-3dlight-color|MsScrollbar-3dlightColor|-ms-scrollbar-arrow-color|MsScrollbarArrowColor|-ms-scrollbar-base-color|MsScrollbarBaseColor|-ms-scrollbar-darkshadow-color|MsScrollbarDarkshadowColor|-ms-scrollbar-face-color|MsScrollbarFaceColor|-ms-scrollbar-highlight-color|MsScrollbarHighlightColor|-ms-scrollbar-shadow-color|MsScrollbarShadowColor|-ms-scrollbar-track-color|MsScrollbarTrackColor|-webkit-border-before|WebkitBorderBefore|-webkit-border-before-color|WebkitBorderBeforeColor|-webkit-tap-highlight-color|WebkitTapHighlightColor|-webkit-text-fill-color|WebkitTextFillColor|-webkit-text-stroke|WebkitTextStroke|-webkit-text-stroke-color|WebkitTextStrokeColor|accent-color|accentColor|background|background-color|backgroundColor|border|border-block|borderBlock|border-block-color|borderBlockColor|border-block-end|borderBlockEnd|border-block-end-color|borderBlockEndColor|border-block-start|borderBlockStart|border-block-start-color|borderBlockStartColor|border-bottom|borderBottom|border-bottom-color|borderBottomColor|border-color|borderColor|border-inline|borderInline|border-inline-color|borderInlineColor|border-inline-end|borderInlineEnd|border-inline-end-color|borderInlineEndColor|border-inline-start|borderInlineStart|border-inline-start-color|borderInlineStartColor|border-left|borderLeft|border-left-color|borderLeftColor|border-right|borderRight|border-right-color|borderRightColor|border-top|borderTop|border-top-color|borderTopColor|caret|caret-color|caretColor|color|column-rule|columnRule|column-rule-color|columnRuleColor|fill|flood-color|floodColor|lighting-color|lightingColor|outline|outline-color|outlineColor|stop-color|stopColor|stroke|stroke-color|strokeColor|text-decoration|textDecoration|text-decoration-color|textDecorationColor|text-emphasis|textEmphasis|text-emphasis-color|textEmphasisColor|(?:fill|stroke)Style|[\\w-]*(?:colou?r|couleur|palette)s?)$/i],[left.property.name=/^(?:-moz-border-bottom-colors|MozBorderBottomColors|-moz-border-left-colors|MozBorderLeftColors|-moz-border-right-colors|MozBorderRightColors|-moz-border-top-colors|MozBorderTopColors|-ms-scrollbar-3dlight-color|MsScrollbar-3dlightColor|-ms-scrollbar-arrow-color|MsScrollbarArrowColor|-ms-scrollbar-base-color|MsScrollbarBaseColor|-ms-scrollbar-darkshadow-color|MsScrollbarDarkshadowColor|-ms-scrollbar-face-color|MsScrollbarFaceColor|-ms-scrollbar-highlight-color|MsScrollbarHighlightColor|-ms-scrollbar-shadow-color|MsScrollbarShadowColor|-ms-scrollbar-track-color|MsScrollbarTrackColor|-webkit-border-before|WebkitBorderBefore|-webkit-border-before-color|WebkitBorderBeforeColor|-webkit-tap-highlight-color|WebkitTapHighlightColor|-webkit-text-fill-color|WebkitTextFillColor|-webkit-text-stroke|WebkitTextStroke|-webkit-text-stroke-color|WebkitTextStrokeColor|accent-color|accentColor|background|background-color|backgroundColor|border|border-block|borderBlock|border-block-color|borderBlockColor|border-block-end|borderBlockEnd|border-block-end-color|borderBlockEndColor|border-block-start|borderBlockStart|border-block-start-color|borderBlockStartColor|border-bottom|borderBottom|border-bottom-color|borderBottomColor|border-color|borderColor|border-inline|borderInline|border-inline-color|borderInlineColor|border-inline-end|borderInlineEnd|border-inline-end-color|borderInlineEndColor|border-inline-start|borderInlineStart|border-inline-start-color|borderInlineStartColor|border-left|borderLeft|border-left-color|borderLeftColor|border-right|borderRight|border-right-color|borderRightColor|border-top|borderTop|border-top-color|borderTopColor|caret|caret-color|caretColor|color|column-rule|columnRule|column-rule-color|columnRuleColor|fill|flood-color|floodColor|lighting-color|lightingColor|outline|outline-color|outlineColor|stop-color|stopColor|stroke|stroke-color|strokeColor|text-decoration|textDecoration|text-decoration-color|textDecorationColor|text-emphasis|textEmphasis|text-emphasis-color|textEmphasisColor|(?:fill|stroke)Style|[\\w-]*(?:colou?r|couleur|palette)s?)$/i],[left.property.value=/^(?:-moz-border-bottom-colors|MozBorderBottomColors|-moz-border-left-colors|MozBorderLeftColors|-moz-border-right-colors|MozBorderRightColors|-moz-border-top-colors|MozBorderTopColors|-ms-scrollbar-3dlight-color|MsScrollbar-3dlightColor|-ms-scrollbar-arrow-color|MsScrollbarArrowColor|-ms-scrollbar-base-color|MsScrollbarBaseColor|-ms-scrollbar-darkshadow-color|MsScrollbarDarkshadowColor|-ms-scrollbar-face-color|MsScrollbarFaceColor|-ms-scrollbar-highlight-color|MsScrollbarHighlightColor|-ms-scrollbar-shadow-color|MsScrollbarShadowColor|-ms-scrollbar-track-color|MsScrollbarTrackColor|-webkit-border-before|WebkitBorderBefore|-webkit-border-before-color|WebkitBorderBeforeColor|-webkit-tap-highlight-color|WebkitTapHighlightColor|-webkit-text-fill-color|WebkitTextFillColor|-webkit-text-stroke|WebkitTextStroke|-webkit-text-stroke-color|WebkitTextStrokeColor|accent-color|accentColor|background|background-color|backgroundColor|border|border-block|borderBlock|border-block-color|borderBlockColor|border-block-end|borderBlockEnd|border-block-end-color|borderBlockEndColor|border-block-start|borderBlockStart|border-block-start-color|borderBlockStartColor|border-bottom|borderBottom|border-bottom-color|borderBottomColor|border-color|borderColor|border-inline|borderInline|border-inline-color|borderInlineColor|border-inline-end|borderInlineEnd|border-inline-end-color|borderInlineEndColor|border-inline-start|borderInlineStart|border-inline-start-color|borderInlineStartColor|border-left|borderLeft|border-left-color|borderLeftColor|border-right|borderRight|border-right-color|borderRightColor|border-top|borderTop|border-top-color|borderTopColor|caret|caret-color|caretColor|color|column-rule|columnRule|column-rule-color|columnRuleColor|fill|flood-color|floodColor|lighting-color|lightingColor|outline|outline-color|outlineColor|stop-color|stopColor|stroke|stroke-color|strokeColor|text-decoration|textDecoration|text-decoration-color|textDecorationColor|text-emphasis|textEmphasis|text-emphasis-color|textEmphasisColor|(?:fill|stroke)Style|[\\w-]*(?:colou?r|couleur|palette)s?)$/i]),AssignmentPattern[left.name=/^(?:-moz-border-bottom-colors|MozBorderBottomColors|-moz-border-left-colors|MozBorderLeftColors|-moz-border-right-colors|MozBorderRightColors|-moz-border-top-colors|MozBorderTopColors|-ms-scrollbar-3dlight-color|MsScrollbar-3dlightColor|-ms-scrollbar-arrow-color|MsScrollbarArrowColor|-ms-scrollbar-base-color|MsScrollbarBaseColor|-ms-scrollbar-darkshadow-color|MsScrollbarDarkshadowColor|-ms-scrollbar-face-color|MsScrollbarFaceColor|-ms-scrollbar-highlight-color|MsScrollbarHighlightColor|-ms-scrollbar-shadow-color|MsScrollbarShadowColor|-ms-scrollbar-track-color|MsScrollbarTrackColor|-webkit-border-before|WebkitBorderBefore|-webkit-border-before-color|WebkitBorderBeforeColor|-webkit-tap-highlight-color|WebkitTapHighlightColor|-webkit-text-fill-color|WebkitTextFillColor|-webkit-text-stroke|WebkitTextStroke|-webkit-text-stroke-color|WebkitTextStrokeColor|accent-color|accentColor|background|background-color|backgroundColor|border|border-block|borderBlock|border-block-color|borderBlockColor|border-block-end|borderBlockEnd|border-block-end-color|borderBlockEndColor|border-block-start|borderBlockStart|border-block-start-color|borderBlockStartColor|border-bottom|borderBottom|border-bottom-color|borderBottomColor|border-color|borderColor|border-inline|borderInline|border-inline-color|borderInlineColor|border-inline-end|borderInlineEnd|border-inline-end-color|borderInlineEndColor|border-inline-start|borderInlineStart|border-inline-start-color|borderInlineStartColor|border-left|borderLeft|border-left-color|borderLeftColor|border-right|borderRight|border-right-color|borderRightColor|border-top|borderTop|border-top-color|borderTopColor|caret|caret-color|caretColor|color|column-rule|columnRule|column-rule-color|columnRuleColor|fill|flood-color|floodColor|lighting-color|lightingColor|outline|outline-color|outlineColor|stop-color|stopColor|stroke|stroke-color|strokeColor|text-decoration|textDecoration|text-decoration-color|textDecorationColor|text-emphasis|textEmphasis|text-emphasis-color|textEmphasisColor|(?:fill|stroke)Style|[\\w-]*(?:colou?r|couleur|palette)s?)$/i],JSXAttribute[name.name=/^(?:-moz-border-bottom-colors|MozBorderBottomColors|-moz-border-left-colors|MozBorderLeftColors|-moz-border-right-colors|MozBorderRightColors|-moz-border-top-colors|MozBorderTopColors|-ms-scrollbar-3dlight-color|MsScrollbar-3dlightColor|-ms-scrollbar-arrow-color|MsScrollbarArrowColor|-ms-scrollbar-base-color|MsScrollbarBaseColor|-ms-scrollbar-darkshadow-color|MsScrollbarDarkshadowColor|-ms-scrollbar-face-color|MsScrollbarFaceColor|-ms-scrollbar-highlight-color|MsScrollbarHighlightColor|-ms-scrollbar-shadow-color|MsScrollbarShadowColor|-ms-scrollbar-track-color|MsScrollbarTrackColor|-webkit-border-before|WebkitBorderBefore|-webkit-border-before-color|WebkitBorderBeforeColor|-webkit-tap-highlight-color|WebkitTapHighlightColor|-webkit-text-fill-color|WebkitTextFillColor|-webkit-text-stroke|WebkitTextStroke|-webkit-text-stroke-color|WebkitTextStrokeColor|accent-color|accentColor|background|background-color|backgroundColor|border|border-block|borderBlock|border-block-color|borderBlockColor|border-block-end|borderBlockEnd|border-block-end-color|borderBlockEndColor|border-block-start|borderBlockStart|border-block-start-color|borderBlockStartColor|border-bottom|borderBottom|border-bottom-color|borderBottomColor|border-color|borderColor|border-inline|borderInline|border-inline-color|borderInlineColor|border-inline-end|borderInlineEnd|border-inline-end-color|borderInlineEndColor|border-inline-start|borderInlineStart|border-inline-start-color|borderInlineStartColor|border-left|borderLeft|border-left-color|borderLeftColor|border-right|borderRight|border-right-color|borderRightColor|border-top|borderTop|border-top-color|borderTopColor|caret|caret-color|caretColor|color|column-rule|columnRule|column-rule-color|columnRuleColor|fill|flood-color|floodColor|lighting-color|lightingColor|outline|outline-color|outlineColor|stop-color|stopColor|stroke|stroke-color|strokeColor|text-decoration|textDecoration|text-decoration-color|textDecorationColor|text-emphasis|textEmphasis|text-emphasis-color|textEmphasisColor|(?:fill|stroke)Style|[\\w-]*(?:colou?r|couleur|palette)s?)$/i],CallExpression:matches([callee.name=/(?:colou?r|couleur|palette)/i],[callee.property.name=/(?:colou?r|couleur|palette)/i])) BlockStatement *):not(BinaryExpression[operator=/^(?:===|!==|==|!=|<|<=|>|>=)$/] > Literal,MemberExpression > Literal.property,Property > Literal.key,TSLiteralType > Literal)',
            message: 'Lire le rôle dans le mode courant.',
        },
        {
            selector:
                ':matches(Property:matches([key.name=/^(?:-moz-border-bottom-colors|MozBorderBottomColors|-moz-border-left-colors|MozBorderLeftColors|-moz-border-right-colors|MozBorderRightColors|-moz-border-top-colors|MozBorderTopColors|-ms-scrollbar-3dlight-color|MsScrollbar-3dlightColor|-ms-scrollbar-arrow-color|MsScrollbarArrowColor|-ms-scrollbar-base-color|MsScrollbarBaseColor|-ms-scrollbar-darkshadow-color|MsScrollbarDarkshadowColor|-ms-scrollbar-face-color|MsScrollbarFaceColor|-ms-scrollbar-highlight-color|MsScrollbarHighlightColor|-ms-scrollbar-shadow-color|MsScrollbarShadowColor|-ms-scrollbar-track-color|MsScrollbarTrackColor|-webkit-border-before|WebkitBorderBefore|-webkit-border-before-color|WebkitBorderBeforeColor|-webkit-tap-highlight-color|WebkitTapHighlightColor|-webkit-text-fill-color|WebkitTextFillColor|-webkit-text-stroke|WebkitTextStroke|-webkit-text-stroke-color|WebkitTextStrokeColor|accent-color|accentColor|background|background-color|backgroundColor|border|border-block|borderBlock|border-block-color|borderBlockColor|border-block-end|borderBlockEnd|border-block-end-color|borderBlockEndColor|border-block-start|borderBlockStart|border-block-start-color|borderBlockStartColor|border-bottom|borderBottom|border-bottom-color|borderBottomColor|border-color|borderColor|border-inline|borderInline|border-inline-color|borderInlineColor|border-inline-end|borderInlineEnd|border-inline-end-color|borderInlineEndColor|border-inline-start|borderInlineStart|border-inline-start-color|borderInlineStartColor|border-left|borderLeft|border-left-color|borderLeftColor|border-right|borderRight|border-right-color|borderRightColor|border-top|borderTop|border-top-color|borderTopColor|caret|caret-color|caretColor|color|column-rule|columnRule|column-rule-color|columnRuleColor|fill|flood-color|floodColor|lighting-color|lightingColor|outline|outline-color|outlineColor|stop-color|stopColor|stroke|stroke-color|strokeColor|text-decoration|textDecoration|text-decoration-color|textDecorationColor|text-emphasis|textEmphasis|text-emphasis-color|textEmphasisColor|(?:fill|stroke)Style|[\\w-]*(?:colou?r|couleur|palette)s?)$/i],[key.value=/^(?:-moz-border-bottom-colors|MozBorderBottomColors|-moz-border-left-colors|MozBorderLeftColors|-moz-border-right-colors|MozBorderRightColors|-moz-border-top-colors|MozBorderTopColors|-ms-scrollbar-3dlight-color|MsScrollbar-3dlightColor|-ms-scrollbar-arrow-color|MsScrollbarArrowColor|-ms-scrollbar-base-color|MsScrollbarBaseColor|-ms-scrollbar-darkshadow-color|MsScrollbarDarkshadowColor|-ms-scrollbar-face-color|MsScrollbarFaceColor|-ms-scrollbar-highlight-color|MsScrollbarHighlightColor|-ms-scrollbar-shadow-color|MsScrollbarShadowColor|-ms-scrollbar-track-color|MsScrollbarTrackColor|-webkit-border-before|WebkitBorderBefore|-webkit-border-before-color|WebkitBorderBeforeColor|-webkit-tap-highlight-color|WebkitTapHighlightColor|-webkit-text-fill-color|WebkitTextFillColor|-webkit-text-stroke|WebkitTextStroke|-webkit-text-stroke-color|WebkitTextStrokeColor|accent-color|accentColor|background|background-color|backgroundColor|border|border-block|borderBlock|border-block-color|borderBlockColor|border-block-end|borderBlockEnd|border-block-end-color|borderBlockEndColor|border-block-start|borderBlockStart|border-block-start-color|borderBlockStartColor|border-bottom|borderBottom|border-bottom-color|borderBottomColor|border-color|borderColor|border-inline|borderInline|border-inline-color|borderInlineColor|border-inline-end|borderInlineEnd|border-inline-end-color|borderInlineEndColor|border-inline-start|borderInlineStart|border-inline-start-color|borderInlineStartColor|border-left|borderLeft|border-left-color|borderLeftColor|border-right|borderRight|border-right-color|borderRightColor|border-top|borderTop|border-top-color|borderTopColor|caret|caret-color|caretColor|color|column-rule|columnRule|column-rule-color|columnRuleColor|fill|flood-color|floodColor|lighting-color|lightingColor|outline|outline-color|outlineColor|stop-color|stopColor|stroke|stroke-color|strokeColor|text-decoration|textDecoration|text-decoration-color|textDecorationColor|text-emphasis|textEmphasis|text-emphasis-color|textEmphasisColor|(?:fill|stroke)Style|[\\w-]*(?:colou?r|couleur|palette)s?)$/i]),PropertyDefinition[key.name=/^(?:-moz-border-bottom-colors|MozBorderBottomColors|-moz-border-left-colors|MozBorderLeftColors|-moz-border-right-colors|MozBorderRightColors|-moz-border-top-colors|MozBorderTopColors|-ms-scrollbar-3dlight-color|MsScrollbar-3dlightColor|-ms-scrollbar-arrow-color|MsScrollbarArrowColor|-ms-scrollbar-base-color|MsScrollbarBaseColor|-ms-scrollbar-darkshadow-color|MsScrollbarDarkshadowColor|-ms-scrollbar-face-color|MsScrollbarFaceColor|-ms-scrollbar-highlight-color|MsScrollbarHighlightColor|-ms-scrollbar-shadow-color|MsScrollbarShadowColor|-ms-scrollbar-track-color|MsScrollbarTrackColor|-webkit-border-before|WebkitBorderBefore|-webkit-border-before-color|WebkitBorderBeforeColor|-webkit-tap-highlight-color|WebkitTapHighlightColor|-webkit-text-fill-color|WebkitTextFillColor|-webkit-text-stroke|WebkitTextStroke|-webkit-text-stroke-color|WebkitTextStrokeColor|accent-color|accentColor|background|background-color|backgroundColor|border|border-block|borderBlock|border-block-color|borderBlockColor|border-block-end|borderBlockEnd|border-block-end-color|borderBlockEndColor|border-block-start|borderBlockStart|border-block-start-color|borderBlockStartColor|border-bottom|borderBottom|border-bottom-color|borderBottomColor|border-color|borderColor|border-inline|borderInline|border-inline-color|borderInlineColor|border-inline-end|borderInlineEnd|border-inline-end-color|borderInlineEndColor|border-inline-start|borderInlineStart|border-inline-start-color|borderInlineStartColor|border-left|borderLeft|border-left-color|borderLeftColor|border-right|borderRight|border-right-color|borderRightColor|border-top|borderTop|border-top-color|borderTopColor|caret|caret-color|caretColor|color|column-rule|columnRule|column-rule-color|columnRuleColor|fill|flood-color|floodColor|lighting-color|lightingColor|outline|outline-color|outlineColor|stop-color|stopColor|stroke|stroke-color|strokeColor|text-decoration|textDecoration|text-decoration-color|textDecorationColor|text-emphasis|textEmphasis|text-emphasis-color|textEmphasisColor|(?:fill|stroke)Style|[\\w-]*(?:colou?r|couleur|palette)s?)$/i],VariableDeclarator:matches([id.name=/^(?:-moz-border-bottom-colors|MozBorderBottomColors|-moz-border-left-colors|MozBorderLeftColors|-moz-border-right-colors|MozBorderRightColors|-moz-border-top-colors|MozBorderTopColors|-ms-scrollbar-3dlight-color|MsScrollbar-3dlightColor|-ms-scrollbar-arrow-color|MsScrollbarArrowColor|-ms-scrollbar-base-color|MsScrollbarBaseColor|-ms-scrollbar-darkshadow-color|MsScrollbarDarkshadowColor|-ms-scrollbar-face-color|MsScrollbarFaceColor|-ms-scrollbar-highlight-color|MsScrollbarHighlightColor|-ms-scrollbar-shadow-color|MsScrollbarShadowColor|-ms-scrollbar-track-color|MsScrollbarTrackColor|-webkit-border-before|WebkitBorderBefore|-webkit-border-before-color|WebkitBorderBeforeColor|-webkit-tap-highlight-color|WebkitTapHighlightColor|-webkit-text-fill-color|WebkitTextFillColor|-webkit-text-stroke|WebkitTextStroke|-webkit-text-stroke-color|WebkitTextStrokeColor|accent-color|accentColor|background|background-color|backgroundColor|border|border-block|borderBlock|border-block-color|borderBlockColor|border-block-end|borderBlockEnd|border-block-end-color|borderBlockEndColor|border-block-start|borderBlockStart|border-block-start-color|borderBlockStartColor|border-bottom|borderBottom|border-bottom-color|borderBottomColor|border-color|borderColor|border-inline|borderInline|border-inline-color|borderInlineColor|border-inline-end|borderInlineEnd|border-inline-end-color|borderInlineEndColor|border-inline-start|borderInlineStart|border-inline-start-color|borderInlineStartColor|border-left|borderLeft|border-left-color|borderLeftColor|border-right|borderRight|border-right-color|borderRightColor|border-top|borderTop|border-top-color|borderTopColor|caret|caret-color|caretColor|color|column-rule|columnRule|column-rule-color|columnRuleColor|fill|flood-color|floodColor|lighting-color|lightingColor|outline|outline-color|outlineColor|stop-color|stopColor|stroke|stroke-color|strokeColor|text-decoration|textDecoration|text-decoration-color|textDecorationColor|text-emphasis|textEmphasis|text-emphasis-color|textEmphasisColor|(?:fill|stroke)Style|[\\w-]*(?:colou?r|couleur|palette)s?)$/i],[id.elements.0.name=/^(?:-moz-border-bottom-colors|MozBorderBottomColors|-moz-border-left-colors|MozBorderLeftColors|-moz-border-right-colors|MozBorderRightColors|-moz-border-top-colors|MozBorderTopColors|-ms-scrollbar-3dlight-color|MsScrollbar-3dlightColor|-ms-scrollbar-arrow-color|MsScrollbarArrowColor|-ms-scrollbar-base-color|MsScrollbarBaseColor|-ms-scrollbar-darkshadow-color|MsScrollbarDarkshadowColor|-ms-scrollbar-face-color|MsScrollbarFaceColor|-ms-scrollbar-highlight-color|MsScrollbarHighlightColor|-ms-scrollbar-shadow-color|MsScrollbarShadowColor|-ms-scrollbar-track-color|MsScrollbarTrackColor|-webkit-border-before|WebkitBorderBefore|-webkit-border-before-color|WebkitBorderBeforeColor|-webkit-tap-highlight-color|WebkitTapHighlightColor|-webkit-text-fill-color|WebkitTextFillColor|-webkit-text-stroke|WebkitTextStroke|-webkit-text-stroke-color|WebkitTextStrokeColor|accent-color|accentColor|background|background-color|backgroundColor|border|border-block|borderBlock|border-block-color|borderBlockColor|border-block-end|borderBlockEnd|border-block-end-color|borderBlockEndColor|border-block-start|borderBlockStart|border-block-start-color|borderBlockStartColor|border-bottom|borderBottom|border-bottom-color|borderBottomColor|border-color|borderColor|border-inline|borderInline|border-inline-color|borderInlineColor|border-inline-end|borderInlineEnd|border-inline-end-color|borderInlineEndColor|border-inline-start|borderInlineStart|border-inline-start-color|borderInlineStartColor|border-left|borderLeft|border-left-color|borderLeftColor|border-right|borderRight|border-right-color|borderRightColor|border-top|borderTop|border-top-color|borderTopColor|caret|caret-color|caretColor|color|column-rule|columnRule|column-rule-color|columnRuleColor|fill|flood-color|floodColor|lighting-color|lightingColor|outline|outline-color|outlineColor|stop-color|stopColor|stroke|stroke-color|strokeColor|text-decoration|textDecoration|text-decoration-color|textDecorationColor|text-emphasis|textEmphasis|text-emphasis-color|textEmphasisColor|(?:fill|stroke)Style|[\\w-]*(?:colou?r|couleur|palette)s?)$/i]),AssignmentExpression:matches([left.name=/^(?:-moz-border-bottom-colors|MozBorderBottomColors|-moz-border-left-colors|MozBorderLeftColors|-moz-border-right-colors|MozBorderRightColors|-moz-border-top-colors|MozBorderTopColors|-ms-scrollbar-3dlight-color|MsScrollbar-3dlightColor|-ms-scrollbar-arrow-color|MsScrollbarArrowColor|-ms-scrollbar-base-color|MsScrollbarBaseColor|-ms-scrollbar-darkshadow-color|MsScrollbarDarkshadowColor|-ms-scrollbar-face-color|MsScrollbarFaceColor|-ms-scrollbar-highlight-color|MsScrollbarHighlightColor|-ms-scrollbar-shadow-color|MsScrollbarShadowColor|-ms-scrollbar-track-color|MsScrollbarTrackColor|-webkit-border-before|WebkitBorderBefore|-webkit-border-before-color|WebkitBorderBeforeColor|-webkit-tap-highlight-color|WebkitTapHighlightColor|-webkit-text-fill-color|WebkitTextFillColor|-webkit-text-stroke|WebkitTextStroke|-webkit-text-stroke-color|WebkitTextStrokeColor|accent-color|accentColor|background|background-color|backgroundColor|border|border-block|borderBlock|border-block-color|borderBlockColor|border-block-end|borderBlockEnd|border-block-end-color|borderBlockEndColor|border-block-start|borderBlockStart|border-block-start-color|borderBlockStartColor|border-bottom|borderBottom|border-bottom-color|borderBottomColor|border-color|borderColor|border-inline|borderInline|border-inline-color|borderInlineColor|border-inline-end|borderInlineEnd|border-inline-end-color|borderInlineEndColor|border-inline-start|borderInlineStart|border-inline-start-color|borderInlineStartColor|border-left|borderLeft|border-left-color|borderLeftColor|border-right|borderRight|border-right-color|borderRightColor|border-top|borderTop|border-top-color|borderTopColor|caret|caret-color|caretColor|color|column-rule|columnRule|column-rule-color|columnRuleColor|fill|flood-color|floodColor|lighting-color|lightingColor|outline|outline-color|outlineColor|stop-color|stopColor|stroke|stroke-color|strokeColor|text-decoration|textDecoration|text-decoration-color|textDecorationColor|text-emphasis|textEmphasis|text-emphasis-color|textEmphasisColor|(?:fill|stroke)Style|[\\w-]*(?:colou?r|couleur|palette)s?)$/i],[left.property.name=/^(?:-moz-border-bottom-colors|MozBorderBottomColors|-moz-border-left-colors|MozBorderLeftColors|-moz-border-right-colors|MozBorderRightColors|-moz-border-top-colors|MozBorderTopColors|-ms-scrollbar-3dlight-color|MsScrollbar-3dlightColor|-ms-scrollbar-arrow-color|MsScrollbarArrowColor|-ms-scrollbar-base-color|MsScrollbarBaseColor|-ms-scrollbar-darkshadow-color|MsScrollbarDarkshadowColor|-ms-scrollbar-face-color|MsScrollbarFaceColor|-ms-scrollbar-highlight-color|MsScrollbarHighlightColor|-ms-scrollbar-shadow-color|MsScrollbarShadowColor|-ms-scrollbar-track-color|MsScrollbarTrackColor|-webkit-border-before|WebkitBorderBefore|-webkit-border-before-color|WebkitBorderBeforeColor|-webkit-tap-highlight-color|WebkitTapHighlightColor|-webkit-text-fill-color|WebkitTextFillColor|-webkit-text-stroke|WebkitTextStroke|-webkit-text-stroke-color|WebkitTextStrokeColor|accent-color|accentColor|background|background-color|backgroundColor|border|border-block|borderBlock|border-block-color|borderBlockColor|border-block-end|borderBlockEnd|border-block-end-color|borderBlockEndColor|border-block-start|borderBlockStart|border-block-start-color|borderBlockStartColor|border-bottom|borderBottom|border-bottom-color|borderBottomColor|border-color|borderColor|border-inline|borderInline|border-inline-color|borderInlineColor|border-inline-end|borderInlineEnd|border-inline-end-color|borderInlineEndColor|border-inline-start|borderInlineStart|border-inline-start-color|borderInlineStartColor|border-left|borderLeft|border-left-color|borderLeftColor|border-right|borderRight|border-right-color|borderRightColor|border-top|borderTop|border-top-color|borderTopColor|caret|caret-color|caretColor|color|column-rule|columnRule|column-rule-color|columnRuleColor|fill|flood-color|floodColor|lighting-color|lightingColor|outline|outline-color|outlineColor|stop-color|stopColor|stroke|stroke-color|strokeColor|text-decoration|textDecoration|text-decoration-color|textDecorationColor|text-emphasis|textEmphasis|text-emphasis-color|textEmphasisColor|(?:fill|stroke)Style|[\\w-]*(?:colou?r|couleur|palette)s?)$/i],[left.property.value=/^(?:-moz-border-bottom-colors|MozBorderBottomColors|-moz-border-left-colors|MozBorderLeftColors|-moz-border-right-colors|MozBorderRightColors|-moz-border-top-colors|MozBorderTopColors|-ms-scrollbar-3dlight-color|MsScrollbar-3dlightColor|-ms-scrollbar-arrow-color|MsScrollbarArrowColor|-ms-scrollbar-base-color|MsScrollbarBaseColor|-ms-scrollbar-darkshadow-color|MsScrollbarDarkshadowColor|-ms-scrollbar-face-color|MsScrollbarFaceColor|-ms-scrollbar-highlight-color|MsScrollbarHighlightColor|-ms-scrollbar-shadow-color|MsScrollbarShadowColor|-ms-scrollbar-track-color|MsScrollbarTrackColor|-webkit-border-before|WebkitBorderBefore|-webkit-border-before-color|WebkitBorderBeforeColor|-webkit-tap-highlight-color|WebkitTapHighlightColor|-webkit-text-fill-color|WebkitTextFillColor|-webkit-text-stroke|WebkitTextStroke|-webkit-text-stroke-color|WebkitTextStrokeColor|accent-color|accentColor|background|background-color|backgroundColor|border|border-block|borderBlock|border-block-color|borderBlockColor|border-block-end|borderBlockEnd|border-block-end-color|borderBlockEndColor|border-block-start|borderBlockStart|border-block-start-color|borderBlockStartColor|border-bottom|borderBottom|border-bottom-color|borderBottomColor|border-color|borderColor|border-inline|borderInline|border-inline-color|borderInlineColor|border-inline-end|borderInlineEnd|border-inline-end-color|borderInlineEndColor|border-inline-start|borderInlineStart|border-inline-start-color|borderInlineStartColor|border-left|borderLeft|border-left-color|borderLeftColor|border-right|borderRight|border-right-color|borderRightColor|border-top|borderTop|border-top-color|borderTopColor|caret|caret-color|caretColor|color|column-rule|columnRule|column-rule-color|columnRuleColor|fill|flood-color|floodColor|lighting-color|lightingColor|outline|outline-color|outlineColor|stop-color|stopColor|stroke|stroke-color|strokeColor|text-decoration|textDecoration|text-decoration-color|textDecorationColor|text-emphasis|textEmphasis|text-emphasis-color|textEmphasisColor|(?:fill|stroke)Style|[\\w-]*(?:colou?r|couleur|palette)s?)$/i]),AssignmentPattern[left.name=/^(?:-moz-border-bottom-colors|MozBorderBottomColors|-moz-border-left-colors|MozBorderLeftColors|-moz-border-right-colors|MozBorderRightColors|-moz-border-top-colors|MozBorderTopColors|-ms-scrollbar-3dlight-color|MsScrollbar-3dlightColor|-ms-scrollbar-arrow-color|MsScrollbarArrowColor|-ms-scrollbar-base-color|MsScrollbarBaseColor|-ms-scrollbar-darkshadow-color|MsScrollbarDarkshadowColor|-ms-scrollbar-face-color|MsScrollbarFaceColor|-ms-scrollbar-highlight-color|MsScrollbarHighlightColor|-ms-scrollbar-shadow-color|MsScrollbarShadowColor|-ms-scrollbar-track-color|MsScrollbarTrackColor|-webkit-border-before|WebkitBorderBefore|-webkit-border-before-color|WebkitBorderBeforeColor|-webkit-tap-highlight-color|WebkitTapHighlightColor|-webkit-text-fill-color|WebkitTextFillColor|-webkit-text-stroke|WebkitTextStroke|-webkit-text-stroke-color|WebkitTextStrokeColor|accent-color|accentColor|background|background-color|backgroundColor|border|border-block|borderBlock|border-block-color|borderBlockColor|border-block-end|borderBlockEnd|border-block-end-color|borderBlockEndColor|border-block-start|borderBlockStart|border-block-start-color|borderBlockStartColor|border-bottom|borderBottom|border-bottom-color|borderBottomColor|border-color|borderColor|border-inline|borderInline|border-inline-color|borderInlineColor|border-inline-end|borderInlineEnd|border-inline-end-color|borderInlineEndColor|border-inline-start|borderInlineStart|border-inline-start-color|borderInlineStartColor|border-left|borderLeft|border-left-color|borderLeftColor|border-right|borderRight|border-right-color|borderRightColor|border-top|borderTop|border-top-color|borderTopColor|caret|caret-color|caretColor|color|column-rule|columnRule|column-rule-color|columnRuleColor|fill|flood-color|floodColor|lighting-color|lightingColor|outline|outline-color|outlineColor|stop-color|stopColor|stroke|stroke-color|strokeColor|text-decoration|textDecoration|text-decoration-color|textDecorationColor|text-emphasis|textEmphasis|text-emphasis-color|textEmphasisColor|(?:fill|stroke)Style|[\\w-]*(?:colou?r|couleur|palette)s?)$/i],JSXAttribute[name.name=/^(?:-moz-border-bottom-colors|MozBorderBottomColors|-moz-border-left-colors|MozBorderLeftColors|-moz-border-right-colors|MozBorderRightColors|-moz-border-top-colors|MozBorderTopColors|-ms-scrollbar-3dlight-color|MsScrollbar-3dlightColor|-ms-scrollbar-arrow-color|MsScrollbarArrowColor|-ms-scrollbar-base-color|MsScrollbarBaseColor|-ms-scrollbar-darkshadow-color|MsScrollbarDarkshadowColor|-ms-scrollbar-face-color|MsScrollbarFaceColor|-ms-scrollbar-highlight-color|MsScrollbarHighlightColor|-ms-scrollbar-shadow-color|MsScrollbarShadowColor|-ms-scrollbar-track-color|MsScrollbarTrackColor|-webkit-border-before|WebkitBorderBefore|-webkit-border-before-color|WebkitBorderBeforeColor|-webkit-tap-highlight-color|WebkitTapHighlightColor|-webkit-text-fill-color|WebkitTextFillColor|-webkit-text-stroke|WebkitTextStroke|-webkit-text-stroke-color|WebkitTextStrokeColor|accent-color|accentColor|background|background-color|backgroundColor|border|border-block|borderBlock|border-block-color|borderBlockColor|border-block-end|borderBlockEnd|border-block-end-color|borderBlockEndColor|border-block-start|borderBlockStart|border-block-start-color|borderBlockStartColor|border-bottom|borderBottom|border-bottom-color|borderBottomColor|border-color|borderColor|border-inline|borderInline|border-inline-color|borderInlineColor|border-inline-end|borderInlineEnd|border-inline-end-color|borderInlineEndColor|border-inline-start|borderInlineStart|border-inline-start-color|borderInlineStartColor|border-left|borderLeft|border-left-color|borderLeftColor|border-right|borderRight|border-right-color|borderRightColor|border-top|borderTop|border-top-color|borderTopColor|caret|caret-color|caretColor|color|column-rule|columnRule|column-rule-color|columnRuleColor|fill|flood-color|floodColor|lighting-color|lightingColor|outline|outline-color|outlineColor|stop-color|stopColor|stroke|stroke-color|strokeColor|text-decoration|textDecoration|text-decoration-color|textDecorationColor|text-emphasis|textEmphasis|text-emphasis-color|textEmphasisColor|(?:fill|stroke)Style|[\\w-]*(?:colou?r|couleur|palette)s?)$/i],CallExpression:matches([callee.name=/(?:colou?r|couleur|palette)/i],[callee.property.name=/(?:colou?r|couleur|palette)/i])) TemplateElement[value.cooked=/^\\s*(?:-moz-activehyperlinktext|-moz-buttondefault|-moz-buttonhoverface|-moz-buttonhovertext|-moz-cellhighlight|-moz-cellhighlighttext|-moz-combobox|-moz-comboboxtext|-moz-default-background-color|-moz-default-color|-moz-dialog|-moz-dialogtext|-moz-dragtargetzone|-moz-eventreerow|-moz-field|-moz-fieldtext|-moz-html-cellhighlight|-moz-html-cellhighlighttext|-moz-hyperlinktext|-moz-mac-accentdarkestshadow|-moz-mac-accentdarkshadow|-moz-mac-accentface|-moz-mac-accentlightesthighlight|-moz-mac-accentlightshadow|-moz-mac-accentregularhighlight|-moz-mac-accentregularshadow|-moz-mac-chrome-active|-moz-mac-chrome-inactive|-moz-mac-focusring|-moz-mac-menuselect|-moz-mac-menushadow|-moz-mac-menutextselect|-moz-menubarhovertext|-moz-menubartext|-moz-menuhover|-moz-menuhovertext|-moz-nativehyperlinktext|-moz-oddtreerow|-moz-visitedhyperlinktext|-moz-win-communicationstext|-moz-win-mediatext|-webkit-activelink|-webkit-focus-ring-color|-webkit-link|-webkit-text|accentcolor|accentcolortext|activeborder|activecaption|activetext|aliceblue|antiquewhite|appworkspace|aqua|aquamarine|azure|background|beige|bisque|black|blanchedalmond|blue|blueviolet|brown|burlywood|buttonborder|buttonface|buttonhighlight|buttonshadow|buttontext|cadetblue|canvas|canvastext|captiontext|chartreuse|chocolate|coral|cornflowerblue|cornsilk|crimson|cyan|darkblue|darkcyan|darkgoldenrod|darkgray|darkgreen|darkgrey|darkkhaki|darkmagenta|darkolivegreen|darkorange|darkorchid|darkred|darksalmon|darkseagreen|darkslateblue|darkslategray|darkslategrey|darkturquoise|darkviolet|deeppink|deepskyblue|dimgray|dimgrey|dodgerblue|field|fieldtext|firebrick|floralwhite|forestgreen|fuchsia|gainsboro|ghostwhite|gold|goldenrod|gray|graytext|green|greenyellow|grey|highlight|highlighttext|honeydew|hotpink|inactiveborder|inactivecaption|inactivecaptiontext|indianred|indigo|infobackground|infotext|ivory|khaki|lavender|lavenderblush|lawngreen|lemonchiffon|lightblue|lightcoral|lightcyan|lightgoldenrodyellow|lightgray|lightgreen|lightgrey|lightpink|lightsalmon|lightseagreen|lightskyblue|lightslategray|lightslategrey|lightsteelblue|lightyellow|lime|limegreen|linen|linktext|magenta|mark|marktext|maroon|mediumaquamarine|mediumblue|mediumorchid|mediumpurple|mediumseagreen|mediumslateblue|mediumspringgreen|mediumturquoise|mediumvioletred|menu|menutext|midnightblue|mintcream|mistyrose|moccasin|navajowhite|navy|oldlace|olive|olivedrab|orange|orangered|orchid|palegoldenrod|palegreen|paleturquoise|palevioletred|papayawhip|peachpuff|peru|pink|plum|powderblue|purple|rebeccapurple|red|rosybrown|royalblue|saddlebrown|salmon|sandybrown|scrollbar|seagreen|seashell|selecteditem|selecteditemtext|sienna|silver|skyblue|slateblue|slategray|slategrey|snow|springgreen|steelblue|tan|teal|thistle|threeddarkshadow|threedface|threedhighlight|threedlightshadow|threedshadow|tomato|turquoise|violet|visitedtext|wheat|white|whitesmoke|window|windowframe|windowtext|yellow|yellowgreen)\\s*$/i]:not(:matches(Property:matches([key.name=/^(?:-moz-border-bottom-colors|MozBorderBottomColors|-moz-border-left-colors|MozBorderLeftColors|-moz-border-right-colors|MozBorderRightColors|-moz-border-top-colors|MozBorderTopColors|-ms-scrollbar-3dlight-color|MsScrollbar-3dlightColor|-ms-scrollbar-arrow-color|MsScrollbarArrowColor|-ms-scrollbar-base-color|MsScrollbarBaseColor|-ms-scrollbar-darkshadow-color|MsScrollbarDarkshadowColor|-ms-scrollbar-face-color|MsScrollbarFaceColor|-ms-scrollbar-highlight-color|MsScrollbarHighlightColor|-ms-scrollbar-shadow-color|MsScrollbarShadowColor|-ms-scrollbar-track-color|MsScrollbarTrackColor|-webkit-border-before|WebkitBorderBefore|-webkit-border-before-color|WebkitBorderBeforeColor|-webkit-tap-highlight-color|WebkitTapHighlightColor|-webkit-text-fill-color|WebkitTextFillColor|-webkit-text-stroke|WebkitTextStroke|-webkit-text-stroke-color|WebkitTextStrokeColor|accent-color|accentColor|background|background-color|backgroundColor|border|border-block|borderBlock|border-block-color|borderBlockColor|border-block-end|borderBlockEnd|border-block-end-color|borderBlockEndColor|border-block-start|borderBlockStart|border-block-start-color|borderBlockStartColor|border-bottom|borderBottom|border-bottom-color|borderBottomColor|border-color|borderColor|border-inline|borderInline|border-inline-color|borderInlineColor|border-inline-end|borderInlineEnd|border-inline-end-color|borderInlineEndColor|border-inline-start|borderInlineStart|border-inline-start-color|borderInlineStartColor|border-left|borderLeft|border-left-color|borderLeftColor|border-right|borderRight|border-right-color|borderRightColor|border-top|borderTop|border-top-color|borderTopColor|caret|caret-color|caretColor|color|column-rule|columnRule|column-rule-color|columnRuleColor|fill|flood-color|floodColor|lighting-color|lightingColor|outline|outline-color|outlineColor|stop-color|stopColor|stroke|stroke-color|strokeColor|text-decoration|textDecoration|text-decoration-color|textDecorationColor|text-emphasis|textEmphasis|text-emphasis-color|textEmphasisColor|(?:fill|stroke)Style|[\\w-]*(?:colou?r|couleur|palette)s?)$/i],[key.value=/^(?:-moz-border-bottom-colors|MozBorderBottomColors|-moz-border-left-colors|MozBorderLeftColors|-moz-border-right-colors|MozBorderRightColors|-moz-border-top-colors|MozBorderTopColors|-ms-scrollbar-3dlight-color|MsScrollbar-3dlightColor|-ms-scrollbar-arrow-color|MsScrollbarArrowColor|-ms-scrollbar-base-color|MsScrollbarBaseColor|-ms-scrollbar-darkshadow-color|MsScrollbarDarkshadowColor|-ms-scrollbar-face-color|MsScrollbarFaceColor|-ms-scrollbar-highlight-color|MsScrollbarHighlightColor|-ms-scrollbar-shadow-color|MsScrollbarShadowColor|-ms-scrollbar-track-color|MsScrollbarTrackColor|-webkit-border-before|WebkitBorderBefore|-webkit-border-before-color|WebkitBorderBeforeColor|-webkit-tap-highlight-color|WebkitTapHighlightColor|-webkit-text-fill-color|WebkitTextFillColor|-webkit-text-stroke|WebkitTextStroke|-webkit-text-stroke-color|WebkitTextStrokeColor|accent-color|accentColor|background|background-color|backgroundColor|border|border-block|borderBlock|border-block-color|borderBlockColor|border-block-end|borderBlockEnd|border-block-end-color|borderBlockEndColor|border-block-start|borderBlockStart|border-block-start-color|borderBlockStartColor|border-bottom|borderBottom|border-bottom-color|borderBottomColor|border-color|borderColor|border-inline|borderInline|border-inline-color|borderInlineColor|border-inline-end|borderInlineEnd|border-inline-end-color|borderInlineEndColor|border-inline-start|borderInlineStart|border-inline-start-color|borderInlineStartColor|border-left|borderLeft|border-left-color|borderLeftColor|border-right|borderRight|border-right-color|borderRightColor|border-top|borderTop|border-top-color|borderTopColor|caret|caret-color|caretColor|color|column-rule|columnRule|column-rule-color|columnRuleColor|fill|flood-color|floodColor|lighting-color|lightingColor|outline|outline-color|outlineColor|stop-color|stopColor|stroke|stroke-color|strokeColor|text-decoration|textDecoration|text-decoration-color|textDecorationColor|text-emphasis|textEmphasis|text-emphasis-color|textEmphasisColor|(?:fill|stroke)Style|[\\w-]*(?:colou?r|couleur|palette)s?)$/i]),PropertyDefinition[key.name=/^(?:-moz-border-bottom-colors|MozBorderBottomColors|-moz-border-left-colors|MozBorderLeftColors|-moz-border-right-colors|MozBorderRightColors|-moz-border-top-colors|MozBorderTopColors|-ms-scrollbar-3dlight-color|MsScrollbar-3dlightColor|-ms-scrollbar-arrow-color|MsScrollbarArrowColor|-ms-scrollbar-base-color|MsScrollbarBaseColor|-ms-scrollbar-darkshadow-color|MsScrollbarDarkshadowColor|-ms-scrollbar-face-color|MsScrollbarFaceColor|-ms-scrollbar-highlight-color|MsScrollbarHighlightColor|-ms-scrollbar-shadow-color|MsScrollbarShadowColor|-ms-scrollbar-track-color|MsScrollbarTrackColor|-webkit-border-before|WebkitBorderBefore|-webkit-border-before-color|WebkitBorderBeforeColor|-webkit-tap-highlight-color|WebkitTapHighlightColor|-webkit-text-fill-color|WebkitTextFillColor|-webkit-text-stroke|WebkitTextStroke|-webkit-text-stroke-color|WebkitTextStrokeColor|accent-color|accentColor|background|background-color|backgroundColor|border|border-block|borderBlock|border-block-color|borderBlockColor|border-block-end|borderBlockEnd|border-block-end-color|borderBlockEndColor|border-block-start|borderBlockStart|border-block-start-color|borderBlockStartColor|border-bottom|borderBottom|border-bottom-color|borderBottomColor|border-color|borderColor|border-inline|borderInline|border-inline-color|borderInlineColor|border-inline-end|borderInlineEnd|border-inline-end-color|borderInlineEndColor|border-inline-start|borderInlineStart|border-inline-start-color|borderInlineStartColor|border-left|borderLeft|border-left-color|borderLeftColor|border-right|borderRight|border-right-color|borderRightColor|border-top|borderTop|border-top-color|borderTopColor|caret|caret-color|caretColor|color|column-rule|columnRule|column-rule-color|columnRuleColor|fill|flood-color|floodColor|lighting-color|lightingColor|outline|outline-color|outlineColor|stop-color|stopColor|stroke|stroke-color|strokeColor|text-decoration|textDecoration|text-decoration-color|textDecorationColor|text-emphasis|textEmphasis|text-emphasis-color|textEmphasisColor|(?:fill|stroke)Style|[\\w-]*(?:colou?r|couleur|palette)s?)$/i],VariableDeclarator:matches([id.name=/^(?:-moz-border-bottom-colors|MozBorderBottomColors|-moz-border-left-colors|MozBorderLeftColors|-moz-border-right-colors|MozBorderRightColors|-moz-border-top-colors|MozBorderTopColors|-ms-scrollbar-3dlight-color|MsScrollbar-3dlightColor|-ms-scrollbar-arrow-color|MsScrollbarArrowColor|-ms-scrollbar-base-color|MsScrollbarBaseColor|-ms-scrollbar-darkshadow-color|MsScrollbarDarkshadowColor|-ms-scrollbar-face-color|MsScrollbarFaceColor|-ms-scrollbar-highlight-color|MsScrollbarHighlightColor|-ms-scrollbar-shadow-color|MsScrollbarShadowColor|-ms-scrollbar-track-color|MsScrollbarTrackColor|-webkit-border-before|WebkitBorderBefore|-webkit-border-before-color|WebkitBorderBeforeColor|-webkit-tap-highlight-color|WebkitTapHighlightColor|-webkit-text-fill-color|WebkitTextFillColor|-webkit-text-stroke|WebkitTextStroke|-webkit-text-stroke-color|WebkitTextStrokeColor|accent-color|accentColor|background|background-color|backgroundColor|border|border-block|borderBlock|border-block-color|borderBlockColor|border-block-end|borderBlockEnd|border-block-end-color|borderBlockEndColor|border-block-start|borderBlockStart|border-block-start-color|borderBlockStartColor|border-bottom|borderBottom|border-bottom-color|borderBottomColor|border-color|borderColor|border-inline|borderInline|border-inline-color|borderInlineColor|border-inline-end|borderInlineEnd|border-inline-end-color|borderInlineEndColor|border-inline-start|borderInlineStart|border-inline-start-color|borderInlineStartColor|border-left|borderLeft|border-left-color|borderLeftColor|border-right|borderRight|border-right-color|borderRightColor|border-top|borderTop|border-top-color|borderTopColor|caret|caret-color|caretColor|color|column-rule|columnRule|column-rule-color|columnRuleColor|fill|flood-color|floodColor|lighting-color|lightingColor|outline|outline-color|outlineColor|stop-color|stopColor|stroke|stroke-color|strokeColor|text-decoration|textDecoration|text-decoration-color|textDecorationColor|text-emphasis|textEmphasis|text-emphasis-color|textEmphasisColor|(?:fill|stroke)Style|[\\w-]*(?:colou?r|couleur|palette)s?)$/i],[id.elements.0.name=/^(?:-moz-border-bottom-colors|MozBorderBottomColors|-moz-border-left-colors|MozBorderLeftColors|-moz-border-right-colors|MozBorderRightColors|-moz-border-top-colors|MozBorderTopColors|-ms-scrollbar-3dlight-color|MsScrollbar-3dlightColor|-ms-scrollbar-arrow-color|MsScrollbarArrowColor|-ms-scrollbar-base-color|MsScrollbarBaseColor|-ms-scrollbar-darkshadow-color|MsScrollbarDarkshadowColor|-ms-scrollbar-face-color|MsScrollbarFaceColor|-ms-scrollbar-highlight-color|MsScrollbarHighlightColor|-ms-scrollbar-shadow-color|MsScrollbarShadowColor|-ms-scrollbar-track-color|MsScrollbarTrackColor|-webkit-border-before|WebkitBorderBefore|-webkit-border-before-color|WebkitBorderBeforeColor|-webkit-tap-highlight-color|WebkitTapHighlightColor|-webkit-text-fill-color|WebkitTextFillColor|-webkit-text-stroke|WebkitTextStroke|-webkit-text-stroke-color|WebkitTextStrokeColor|accent-color|accentColor|background|background-color|backgroundColor|border|border-block|borderBlock|border-block-color|borderBlockColor|border-block-end|borderBlockEnd|border-block-end-color|borderBlockEndColor|border-block-start|borderBlockStart|border-block-start-color|borderBlockStartColor|border-bottom|borderBottom|border-bottom-color|borderBottomColor|border-color|borderColor|border-inline|borderInline|border-inline-color|borderInlineColor|border-inline-end|borderInlineEnd|border-inline-end-color|borderInlineEndColor|border-inline-start|borderInlineStart|border-inline-start-color|borderInlineStartColor|border-left|borderLeft|border-left-color|borderLeftColor|border-right|borderRight|border-right-color|borderRightColor|border-top|borderTop|border-top-color|borderTopColor|caret|caret-color|caretColor|color|column-rule|columnRule|column-rule-color|columnRuleColor|fill|flood-color|floodColor|lighting-color|lightingColor|outline|outline-color|outlineColor|stop-color|stopColor|stroke|stroke-color|strokeColor|text-decoration|textDecoration|text-decoration-color|textDecorationColor|text-emphasis|textEmphasis|text-emphasis-color|textEmphasisColor|(?:fill|stroke)Style|[\\w-]*(?:colou?r|couleur|palette)s?)$/i]),AssignmentExpression:matches([left.name=/^(?:-moz-border-bottom-colors|MozBorderBottomColors|-moz-border-left-colors|MozBorderLeftColors|-moz-border-right-colors|MozBorderRightColors|-moz-border-top-colors|MozBorderTopColors|-ms-scrollbar-3dlight-color|MsScrollbar-3dlightColor|-ms-scrollbar-arrow-color|MsScrollbarArrowColor|-ms-scrollbar-base-color|MsScrollbarBaseColor|-ms-scrollbar-darkshadow-color|MsScrollbarDarkshadowColor|-ms-scrollbar-face-color|MsScrollbarFaceColor|-ms-scrollbar-highlight-color|MsScrollbarHighlightColor|-ms-scrollbar-shadow-color|MsScrollbarShadowColor|-ms-scrollbar-track-color|MsScrollbarTrackColor|-webkit-border-before|WebkitBorderBefore|-webkit-border-before-color|WebkitBorderBeforeColor|-webkit-tap-highlight-color|WebkitTapHighlightColor|-webkit-text-fill-color|WebkitTextFillColor|-webkit-text-stroke|WebkitTextStroke|-webkit-text-stroke-color|WebkitTextStrokeColor|accent-color|accentColor|background|background-color|backgroundColor|border|border-block|borderBlock|border-block-color|borderBlockColor|border-block-end|borderBlockEnd|border-block-end-color|borderBlockEndColor|border-block-start|borderBlockStart|border-block-start-color|borderBlockStartColor|border-bottom|borderBottom|border-bottom-color|borderBottomColor|border-color|borderColor|border-inline|borderInline|border-inline-color|borderInlineColor|border-inline-end|borderInlineEnd|border-inline-end-color|borderInlineEndColor|border-inline-start|borderInlineStart|border-inline-start-color|borderInlineStartColor|border-left|borderLeft|border-left-color|borderLeftColor|border-right|borderRight|border-right-color|borderRightColor|border-top|borderTop|border-top-color|borderTopColor|caret|caret-color|caretColor|color|column-rule|columnRule|column-rule-color|columnRuleColor|fill|flood-color|floodColor|lighting-color|lightingColor|outline|outline-color|outlineColor|stop-color|stopColor|stroke|stroke-color|strokeColor|text-decoration|textDecoration|text-decoration-color|textDecorationColor|text-emphasis|textEmphasis|text-emphasis-color|textEmphasisColor|(?:fill|stroke)Style|[\\w-]*(?:colou?r|couleur|palette)s?)$/i],[left.property.name=/^(?:-moz-border-bottom-colors|MozBorderBottomColors|-moz-border-left-colors|MozBorderLeftColors|-moz-border-right-colors|MozBorderRightColors|-moz-border-top-colors|MozBorderTopColors|-ms-scrollbar-3dlight-color|MsScrollbar-3dlightColor|-ms-scrollbar-arrow-color|MsScrollbarArrowColor|-ms-scrollbar-base-color|MsScrollbarBaseColor|-ms-scrollbar-darkshadow-color|MsScrollbarDarkshadowColor|-ms-scrollbar-face-color|MsScrollbarFaceColor|-ms-scrollbar-highlight-color|MsScrollbarHighlightColor|-ms-scrollbar-shadow-color|MsScrollbarShadowColor|-ms-scrollbar-track-color|MsScrollbarTrackColor|-webkit-border-before|WebkitBorderBefore|-webkit-border-before-color|WebkitBorderBeforeColor|-webkit-tap-highlight-color|WebkitTapHighlightColor|-webkit-text-fill-color|WebkitTextFillColor|-webkit-text-stroke|WebkitTextStroke|-webkit-text-stroke-color|WebkitTextStrokeColor|accent-color|accentColor|background|background-color|backgroundColor|border|border-block|borderBlock|border-block-color|borderBlockColor|border-block-end|borderBlockEnd|border-block-end-color|borderBlockEndColor|border-block-start|borderBlockStart|border-block-start-color|borderBlockStartColor|border-bottom|borderBottom|border-bottom-color|borderBottomColor|border-color|borderColor|border-inline|borderInline|border-inline-color|borderInlineColor|border-inline-end|borderInlineEnd|border-inline-end-color|borderInlineEndColor|border-inline-start|borderInlineStart|border-inline-start-color|borderInlineStartColor|border-left|borderLeft|border-left-color|borderLeftColor|border-right|borderRight|border-right-color|borderRightColor|border-top|borderTop|border-top-color|borderTopColor|caret|caret-color|caretColor|color|column-rule|columnRule|column-rule-color|columnRuleColor|fill|flood-color|floodColor|lighting-color|lightingColor|outline|outline-color|outlineColor|stop-color|stopColor|stroke|stroke-color|strokeColor|text-decoration|textDecoration|text-decoration-color|textDecorationColor|text-emphasis|textEmphasis|text-emphasis-color|textEmphasisColor|(?:fill|stroke)Style|[\\w-]*(?:colou?r|couleur|palette)s?)$/i],[left.property.value=/^(?:-moz-border-bottom-colors|MozBorderBottomColors|-moz-border-left-colors|MozBorderLeftColors|-moz-border-right-colors|MozBorderRightColors|-moz-border-top-colors|MozBorderTopColors|-ms-scrollbar-3dlight-color|MsScrollbar-3dlightColor|-ms-scrollbar-arrow-color|MsScrollbarArrowColor|-ms-scrollbar-base-color|MsScrollbarBaseColor|-ms-scrollbar-darkshadow-color|MsScrollbarDarkshadowColor|-ms-scrollbar-face-color|MsScrollbarFaceColor|-ms-scrollbar-highlight-color|MsScrollbarHighlightColor|-ms-scrollbar-shadow-color|MsScrollbarShadowColor|-ms-scrollbar-track-color|MsScrollbarTrackColor|-webkit-border-before|WebkitBorderBefore|-webkit-border-before-color|WebkitBorderBeforeColor|-webkit-tap-highlight-color|WebkitTapHighlightColor|-webkit-text-fill-color|WebkitTextFillColor|-webkit-text-stroke|WebkitTextStroke|-webkit-text-stroke-color|WebkitTextStrokeColor|accent-color|accentColor|background|background-color|backgroundColor|border|border-block|borderBlock|border-block-color|borderBlockColor|border-block-end|borderBlockEnd|border-block-end-color|borderBlockEndColor|border-block-start|borderBlockStart|border-block-start-color|borderBlockStartColor|border-bottom|borderBottom|border-bottom-color|borderBottomColor|border-color|borderColor|border-inline|borderInline|border-inline-color|borderInlineColor|border-inline-end|borderInlineEnd|border-inline-end-color|borderInlineEndColor|border-inline-start|borderInlineStart|border-inline-start-color|borderInlineStartColor|border-left|borderLeft|border-left-color|borderLeftColor|border-right|borderRight|border-right-color|borderRightColor|border-top|borderTop|border-top-color|borderTopColor|caret|caret-color|caretColor|color|column-rule|columnRule|column-rule-color|columnRuleColor|fill|flood-color|floodColor|lighting-color|lightingColor|outline|outline-color|outlineColor|stop-color|stopColor|stroke|stroke-color|strokeColor|text-decoration|textDecoration|text-decoration-color|textDecorationColor|text-emphasis|textEmphasis|text-emphasis-color|textEmphasisColor|(?:fill|stroke)Style|[\\w-]*(?:colou?r|couleur|palette)s?)$/i]),AssignmentPattern[left.name=/^(?:-moz-border-bottom-colors|MozBorderBottomColors|-moz-border-left-colors|MozBorderLeftColors|-moz-border-right-colors|MozBorderRightColors|-moz-border-top-colors|MozBorderTopColors|-ms-scrollbar-3dlight-color|MsScrollbar-3dlightColor|-ms-scrollbar-arrow-color|MsScrollbarArrowColor|-ms-scrollbar-base-color|MsScrollbarBaseColor|-ms-scrollbar-darkshadow-color|MsScrollbarDarkshadowColor|-ms-scrollbar-face-color|MsScrollbarFaceColor|-ms-scrollbar-highlight-color|MsScrollbarHighlightColor|-ms-scrollbar-shadow-color|MsScrollbarShadowColor|-ms-scrollbar-track-color|MsScrollbarTrackColor|-webkit-border-before|WebkitBorderBefore|-webkit-border-before-color|WebkitBorderBeforeColor|-webkit-tap-highlight-color|WebkitTapHighlightColor|-webkit-text-fill-color|WebkitTextFillColor|-webkit-text-stroke|WebkitTextStroke|-webkit-text-stroke-color|WebkitTextStrokeColor|accent-color|accentColor|background|background-color|backgroundColor|border|border-block|borderBlock|border-block-color|borderBlockColor|border-block-end|borderBlockEnd|border-block-end-color|borderBlockEndColor|border-block-start|borderBlockStart|border-block-start-color|borderBlockStartColor|border-bottom|borderBottom|border-bottom-color|borderBottomColor|border-color|borderColor|border-inline|borderInline|border-inline-color|borderInlineColor|border-inline-end|borderInlineEnd|border-inline-end-color|borderInlineEndColor|border-inline-start|borderInlineStart|border-inline-start-color|borderInlineStartColor|border-left|borderLeft|border-left-color|borderLeftColor|border-right|borderRight|border-right-color|borderRightColor|border-top|borderTop|border-top-color|borderTopColor|caret|caret-color|caretColor|color|column-rule|columnRule|column-rule-color|columnRuleColor|fill|flood-color|floodColor|lighting-color|lightingColor|outline|outline-color|outlineColor|stop-color|stopColor|stroke|stroke-color|strokeColor|text-decoration|textDecoration|text-decoration-color|textDecorationColor|text-emphasis|textEmphasis|text-emphasis-color|textEmphasisColor|(?:fill|stroke)Style|[\\w-]*(?:colou?r|couleur|palette)s?)$/i],JSXAttribute[name.name=/^(?:-moz-border-bottom-colors|MozBorderBottomColors|-moz-border-left-colors|MozBorderLeftColors|-moz-border-right-colors|MozBorderRightColors|-moz-border-top-colors|MozBorderTopColors|-ms-scrollbar-3dlight-color|MsScrollbar-3dlightColor|-ms-scrollbar-arrow-color|MsScrollbarArrowColor|-ms-scrollbar-base-color|MsScrollbarBaseColor|-ms-scrollbar-darkshadow-color|MsScrollbarDarkshadowColor|-ms-scrollbar-face-color|MsScrollbarFaceColor|-ms-scrollbar-highlight-color|MsScrollbarHighlightColor|-ms-scrollbar-shadow-color|MsScrollbarShadowColor|-ms-scrollbar-track-color|MsScrollbarTrackColor|-webkit-border-before|WebkitBorderBefore|-webkit-border-before-color|WebkitBorderBeforeColor|-webkit-tap-highlight-color|WebkitTapHighlightColor|-webkit-text-fill-color|WebkitTextFillColor|-webkit-text-stroke|WebkitTextStroke|-webkit-text-stroke-color|WebkitTextStrokeColor|accent-color|accentColor|background|background-color|backgroundColor|border|border-block|borderBlock|border-block-color|borderBlockColor|border-block-end|borderBlockEnd|border-block-end-color|borderBlockEndColor|border-block-start|borderBlockStart|border-block-start-color|borderBlockStartColor|border-bottom|borderBottom|border-bottom-color|borderBottomColor|border-color|borderColor|border-inline|borderInline|border-inline-color|borderInlineColor|border-inline-end|borderInlineEnd|border-inline-end-color|borderInlineEndColor|border-inline-start|borderInlineStart|border-inline-start-color|borderInlineStartColor|border-left|borderLeft|border-left-color|borderLeftColor|border-right|borderRight|border-right-color|borderRightColor|border-top|borderTop|border-top-color|borderTopColor|caret|caret-color|caretColor|color|column-rule|columnRule|column-rule-color|columnRuleColor|fill|flood-color|floodColor|lighting-color|lightingColor|outline|outline-color|outlineColor|stop-color|stopColor|stroke|stroke-color|strokeColor|text-decoration|textDecoration|text-decoration-color|textDecorationColor|text-emphasis|textEmphasis|text-emphasis-color|textEmphasisColor|(?:fill|stroke)Style|[\\w-]*(?:colou?r|couleur|palette)s?)$/i],CallExpression:matches([callee.name=/(?:colou?r|couleur|palette)/i],[callee.property.name=/(?:colou?r|couleur|palette)/i])) BlockStatement *):not(:matches(BinaryExpression[operator=/^(?:===|!==|==|!=|<|<=|>|>=)$/] > TemplateLiteral,MemberExpression > TemplateLiteral.property,Property > TemplateLiteral.key,TSLiteralType > TemplateLiteral) > TemplateElement)',
            message: 'Lire le rôle dans le mode courant.',
        },
        {
            selector:
                'AssignmentExpression:matches([left.object.object.name=/^(?:document|window)$/][left.object.property.name="location"],[left.object.property.name="location"]:matches([left.property.name="href"],[left.property.value="href"]),[left.property.name="location"]:matches([left.object.name=/^(?:document|window)$/],[left.object.property.name="document"],[left.object.arguments.0.name="DOCUMENT"]),[left.object.name="location"],[left.type="Identifier"][left.name="location"])',
            message: 'Naviguer avec le routeur de la pile.',
        },
        {
            selector:
                'CallExpression:matches([callee.object.name="location"],[callee.object.property.name="location"]):matches([callee.property.name="assign"],[callee.property.value="assign"])',
            message: 'Naviguer avec le routeur de la pile.',
        },
        {
            selector:
                'CallExpression:matches([callee.object.name="location"],[callee.object.property.name="location"])[arguments.length=1]:matches([callee.property.name="replace"],[callee.property.value="replace"])',
            message: 'Naviguer avec le routeur de la pile.',
        },
        {
            selector:
                'VariableDeclaration[declare=true] > VariableDeclarator[id.name=/^(?:window|self|globalThis|Window|top|parent|frames|opener|frameElement|fetch|XMLHttpRequest|WebSocket|EventSource|WebTransport|RTCPeerConnection|Worker|SharedWorker|open|history|navigation|localStorage|sessionStorage|indexedDB|caches|cookieStore|console|CSSStyleSheet)$/]',
            message: 'Retirer la redéclaration du global.',
        },
        {
            selector:
                'TSDeclareFunction[id.name=/^(?:window|self|globalThis|Window|top|parent|frames|opener|frameElement|fetch|XMLHttpRequest|WebSocket|EventSource|WebTransport|RTCPeerConnection|Worker|SharedWorker|open|history|navigation|localStorage|sessionStorage|indexedDB|caches|cookieStore|console|CSSStyleSheet)$/]',
            message: 'Retirer la redéclaration du global.',
        },
        {
            selector:
                'ClassDeclaration[declare=true][id.name=/^(?:window|self|globalThis|Window|top|parent|frames|opener|frameElement|fetch|XMLHttpRequest|WebSocket|EventSource|WebTransport|RTCPeerConnection|Worker|SharedWorker|open|history|navigation|localStorage|sessionStorage|indexedDB|caches|cookieStore|console|CSSStyleSheet)$/]',
            message: 'Retirer la redéclaration du global.',
        },
        {
            selector:
                'ImportExpression[source.value=/^(?:axios(?:\\x2f.*)?|rxjs\\x2f(?:ajax|fetch|webSocket|internal)(?:\\x2f.*)?)$/]',
            message: 'Retirer le transport de la page.',
        },
        {
            selector:
                'ImportExpression > TemplateLiteral > TemplateElement[value.cooked=/^(?:axios(?:\\x2f.*)?|rxjs\\x2f(?:ajax|fetch|webSocket|internal)(?:\\x2f.*)?)$/]',
            message: 'Retirer le transport de la page.',
        },
        {
            selector:
                ':matches(ImportDeclaration,ImportExpression,ExportNamedDeclaration,ExportAllDeclaration)[source.value=/^\\s*(?:data|blob):/i]',
            message: 'Écrire le code dans un module du projet.',
        },
        {
            selector:
                'Property:matches([key.name=/^(?:httpEquiv|http-equiv)$/i],[key.value=/^(?:httpEquiv|http-equiv)$/i])',
            message: 'Laisser les métadonnées de navigation à la coque.',
        },
        {
            selector:
                'Property[key.name=/^(?:innerHTML|outerHTML|insertAdjacentHTML|setHTMLUnsafe|parseHTMLUnsafe|createContextualFragment)$/]:not(ObjectPattern > Property)',
            message: 'Rendre le contenu comme texte.',
        },
        {
            selector:
                'Literal[value=/^\\[?(?:innerHTML|outerHTML|insertAdjacentHTML|setHTMLUnsafe|parseHTMLUnsafe|createContextualFragment)\\]?$/]:not(MemberExpression > Literal.property)',
            message: 'Rendre le contenu comme texte.',
        },
        {
            selector:
                'CallExpression[callee.property.name=/^setAttribute(?:NS)?$/]:matches([arguments.0.value=/^srcdoc$/i],[arguments.length>2][arguments.1.value=/^srcdoc$/i])',
            message: 'Composer le contenu dans la vue.',
        },
        {
            selector:
                'CallExpression:matches([callee.name=/^createElement(?:NS)?$/],[callee.property.name=/^createElement(?:NS)?$/]) > Literal[value=/^(?:style|link|base|meta|font)$/i]',
            message: 'Composer la structure dans la vue.',
        },
        {
            selector:
                'MemberExpression:matches([computed=false][property.name="style"],[property.value="style"])',
            message: 'Activer une classe au lieu de modifier le style.',
        },
        {
            selector:
                'VariableDeclarator > ObjectPattern > Property[key.name="style"]',
            message: 'Activer une classe au lieu de modifier le style.',
        },
        {
            selector:
                'CallExpression[callee.property.name=/^setAttribute(?:NS)?$/]:matches([arguments.0.value=/^style$/i],[arguments.length>2][arguments.1.value=/^style$/i])',
            message: 'Activer une classe au lieu de modifier le style.',
        },
        {
            selector: 'Literal[value=/prefers-color-scheme/i]',
            message: 'Lire le mode public du socle.',
        },
        {
            selector:
                'Literal[value=/^(?:(?:https?|wss?):)?\\x2f\\x2f/i]:not(JSXAttribute > Literal)',
            message: 'Décrire le service dans le contrat.',
        },
        {
            selector:
                'TemplateElement[value.cooked=/^(?:(?:https?|wss?):)?\\x2f\\x2f/i]',
            message: 'Décrire le service dans le contrat.',
        },
        {
            selector: 'Literal[value=/^\\x2fapi(?:\\x2f|$)/]',
            message: 'Passer par le service publié.',
        },
        {
            selector: 'TemplateElement[value.cooked=/^\\x2fapi(?:\\x2f|$)/]',
            message: 'Passer par le service publié.',
        },
        {
            selector:
                'Decorator > CallExpression > ObjectExpression > Property[computed=true]',
            message: 'Écrire les liaisons vérifiables explicitement.',
        },
        {
            selector:
                "Decorator Property:matches([key.name='host'], [key.value='host']) > ObjectExpression > Property[value.type!='Literal']",
            message: 'Écrire les liaisons vérifiables explicitement.',
        },
        {
            selector:
                "Decorator Property:matches([key.name='host'], [key.value='host']) > :not(ObjectExpression).value",
            message: 'Écrire les liaisons vérifiables explicitement.',
        },
        {
            selector:
                "Decorator Property:matches([key.name='host'], [key.value='host']) > ObjectExpression > :matches(SpreadElement,Property[computed=true])",
            message: 'Écrire les liaisons vérifiables explicitement.',
        },
        {
            selector:
                "Decorator Property:matches([key.name='host'], [key.value='host']) > ObjectExpression > Property > Literal.value[value=/\\$event[\\s\\S]*(?:\\.|\\?\\.)\\s*(?:ownerDocument|defaultView|getRootNode|composedPath|contentWindow|contentDocument|view|navigation|location|opener|parent|top)\\b/]",
            message: 'Écrire les liaisons vérifiables explicitement.',
        },
        {
            selector:
                "Decorator Property:matches([key.name='host'], [key.value='host']) > ObjectExpression > Property > Literal.value[value=/\\$event[\\s\\S]*\\[/]",
            message: 'Écrire les liaisons vérifiables explicitement.',
        },
        {
            selector:
                'Decorator[expression.callee.name="HostBinding"] > CallExpression > :not(Literal, Identifier[name="HostBinding"])',
            message: 'Écrire les liaisons vérifiables explicitement.',
        },
        {
            selector:
                'Decorator[expression.callee.name="HostListener"] > CallExpression > ArrayExpression > Literal[value=/\\$event[\\s\\S]*(?:\\.|\\?\\.)\\s*(?:ownerDocument|defaultView|getRootNode|composedPath|contentWindow|contentDocument|view|navigation|location|opener|parent|top)\\b/]',
            message: 'Limiter les arguments à des données locales.',
        },
        {
            selector:
                'Decorator[expression.callee.name="HostListener"] > CallExpression > ArrayExpression > Literal[value=/\\$event[\\s\\S]*\\[/]',
            message: 'Limiter les arguments à des données locales.',
        },
        {
            selector:
                'Decorator[expression.callee.name="HostListener"] > CallExpression > ArrayExpression > :not(Literal)',
            message: 'Limiter les arguments à des données locales.',
        },
        {
            selector:
                'Decorator[expression.callee.name="HostListener"] > CallExpression > :not(Literal, ArrayExpression, Identifier[name="HostListener"])',
            message: 'Limiter les arguments à des données locales.',
        },
        {
            selector:
                'MemberExpression:matches([property.name=/^bypassSecurityTrust/],[property.value=/^bypassSecurityTrust/])',
            message: 'Employer la liaison sûre du framework.',
        },
        {
            selector:
                'ObjectPattern > Property[key.name=/^bypassSecurityTrust/]',
            message: 'Employer la liaison sûre du framework.',
        },
        {
            selector:
                'ImportExpression[source.value=/^@angular\\x2fcommon\\x2fhttp(?:\\x2f|$)/]',
            message: 'Passer par la commande du socle.',
        },
        {
            selector:
                'CallExpression[callee.property.name="setStyle"][arguments.length>2]',
            message: 'Activer une classe au lieu de modifier le style.',
        },
        {
            selector: 'MemberExpression[property.name=/^ɵ/]',
            message: 'Importer une API publique Angular.',
        },
        {
            selector:
                'ImportDeclaration[source.value=/^@angular\\x2f/] > ImportNamespaceSpecifier',
            message: 'Importer une API publique Angular.',
        },
        {
            selector:
                'Decorator ObjectExpression > Property:matches([key.name="styles"],[key.value="styles"])',
            message: 'Placer le CSS dans un fichier voisin.',
        },
        {
            selector:
                'Decorator ObjectExpression > Property:matches([key.name="styleUrl"],[key.value="styleUrl"]):not([value.type="Literal"][value.value=/^\\.\\x2f[\\w-]+(?:\\.[\\w-]+)*\\.css$/])',
            message: 'Nommer chaque feuille CSS du dossier.',
        },
        {
            selector:
                'Decorator ObjectExpression > Property:matches([key.name="styleUrls"],[key.value="styleUrls"])[value.type!="ArrayExpression"]',
            message: 'Nommer chaque feuille CSS du dossier.',
        },
        {
            selector:
                'Decorator ObjectExpression > Property:matches([key.name="styleUrls"],[key.value="styleUrls"]) > ArrayExpression.value > :not(Literal[value=/^\\.\\x2f[\\w-]+(?:\\.[\\w-]+)*\\.css$/])',
            message: 'Nommer chaque feuille CSS du dossier.',
        },
        {
            selector:
                "Decorator Property:matches([key.name='host'], [key.value='host']) > ObjectExpression > Property:matches([key.name=/^style$/i],[key.value=/^(?:style|\\[(?:attr\\.)?style(?:\\.[^\\]]*)?\\]|\\[ngStyle\\])$/i])",
            message: 'Basculer une classe autorisée.',
        },
        {
            selector:
                'Decorator[expression.callee.name="HostBinding"] > CallExpression > Literal[value=/^(?:attr\\.)?style(?:\\.|$)/i]',
            message: 'Basculer une classe autorisée.',
        },
        {
            selector:
                'PropertyDefinition[key.name="style"] > Decorator[expression.callee.name="HostBinding"][expression.arguments.length=0]',
            message: 'Basculer une classe autorisée.',
        },
    ],
    html: [
        {
            selector:
                'TextAttribute[name=/^(-moz-border-bottom-colors|-moz-border-left-colors|-moz-border-right-colors|-moz-border-top-colors|-ms-scrollbar-3dlight-color|-ms-scrollbar-arrow-color|-ms-scrollbar-base-color|-ms-scrollbar-darkshadow-color|-ms-scrollbar-face-color|-ms-scrollbar-highlight-color|-ms-scrollbar-shadow-color|-ms-scrollbar-track-color|-webkit-border-before|-webkit-border-before-color|-webkit-box-reflect|-webkit-mask|-webkit-mask-box-image|-webkit-mask-image|-webkit-tap-highlight-color|-webkit-text-fill-color|-webkit-text-stroke|-webkit-text-stroke-color|accent-color|backdrop-filter|background|background-color|background-image|border|border-block|border-block-color|border-block-end|border-block-end-color|border-block-start|border-block-start-color|border-bottom|border-bottom-color|border-color|border-image|border-image-source|border-inline|border-inline-color|border-inline-end|border-inline-end-color|border-inline-start|border-inline-start-color|border-left|border-left-color|border-right|border-right-color|border-top|border-top-color|box-shadow|caret|caret-color|color|column-rule|column-rule-color|content|fill|filter|flood-color|lighting-color|list-style|list-style-image|mask|mask-border|mask-border-source|mask-image|outline|outline-color|scrollbar-color|shape-outside|stop-color|stroke|stroke-color|text-decoration|text-decoration-color|text-emphasis|text-emphasis-color|text-shadow)$/i][value=/^\\s*(?:(?:#(?:[a-f0-9]{3,4}|[a-f0-9]{6}|[a-f0-9]{8})|-moz-activehyperlinktext|-moz-buttondefault|-moz-buttonhoverface|-moz-buttonhovertext|-moz-cellhighlight|-moz-cellhighlighttext|-moz-combobox|-moz-comboboxtext|-moz-default-background-color|-moz-default-color|-moz-dialog|-moz-dialogtext|-moz-dragtargetzone|-moz-eventreerow|-moz-field|-moz-fieldtext|-moz-html-cellhighlight|-moz-html-cellhighlighttext|-moz-hyperlinktext|-moz-mac-accentdarkestshadow|-moz-mac-accentdarkshadow|-moz-mac-accentface|-moz-mac-accentlightesthighlight|-moz-mac-accentlightshadow|-moz-mac-accentregularhighlight|-moz-mac-accentregularshadow|-moz-mac-chrome-active|-moz-mac-chrome-inactive|-moz-mac-focusring|-moz-mac-menuselect|-moz-mac-menushadow|-moz-mac-menutextselect|-moz-menubarhovertext|-moz-menubartext|-moz-menuhover|-moz-menuhovertext|-moz-nativehyperlinktext|-moz-oddtreerow|-moz-visitedhyperlinktext|-moz-win-communicationstext|-moz-win-mediatext|-webkit-activelink|-webkit-focus-ring-color|-webkit-link|-webkit-text|accentcolor|accentcolortext|activeborder|activecaption|activetext|aliceblue|antiquewhite|appworkspace|aqua|aquamarine|azure|background|beige|bisque|black|blanchedalmond|blue|blueviolet|brown|burlywood|buttonborder|buttonface|buttonhighlight|buttonshadow|buttontext|cadetblue|canvas|canvastext|captiontext|chartreuse|chocolate|coral|cornflowerblue|cornsilk|crimson|cyan|darkblue|darkcyan|darkgoldenrod|darkgray|darkgreen|darkgrey|darkkhaki|darkmagenta|darkolivegreen|darkorange|darkorchid|darkred|darksalmon|darkseagreen|darkslateblue|darkslategray|darkslategrey|darkturquoise|darkviolet|deeppink|deepskyblue|dimgray|dimgrey|dodgerblue|field|fieldtext|firebrick|floralwhite|forestgreen|fuchsia|gainsboro|ghostwhite|gold|goldenrod|gray|graytext|green|greenyellow|grey|highlight|highlighttext|honeydew|hotpink|inactiveborder|inactivecaption|inactivecaptiontext|indianred|indigo|infobackground|infotext|ivory|khaki|lavender|lavenderblush|lawngreen|lemonchiffon|lightblue|lightcoral|lightcyan|lightgoldenrodyellow|lightgray|lightgreen|lightgrey|lightpink|lightsalmon|lightseagreen|lightskyblue|lightslategray|lightslategrey|lightsteelblue|lightyellow|lime|limegreen|linen|linktext|magenta|mark|marktext|maroon|mediumaquamarine|mediumblue|mediumorchid|mediumpurple|mediumseagreen|mediumslateblue|mediumspringgreen|mediumturquoise|mediumvioletred|menu|menutext|midnightblue|mintcream|mistyrose|moccasin|navajowhite|navy|oldlace|olive|olivedrab|orange|orangered|orchid|palegoldenrod|palegreen|paleturquoise|palevioletred|papayawhip|peachpuff|peru|pink|plum|powderblue|purple|rebeccapurple|red|rosybrown|royalblue|saddlebrown|salmon|sandybrown|scrollbar|seagreen|seashell|selecteditem|selecteditemtext|sienna|silver|skyblue|slateblue|slategray|slategrey|snow|springgreen|steelblue|tan|teal|thistle|threeddarkshadow|threedface|threedhighlight|threedlightshadow|threedshadow|tomato|turquoise|violet|visitedtext|wheat|white|whitesmoke|window|windowframe|windowtext|yellow|yellowgreen)\\s*$|(?:rgb|rgba|hsl|hsla|hwb|lab|lch|oklab|oklch|color|color-mix|device-cmyk|light-dark)\\()/i]',
            message: 'Relier le dessin au rôle de données approuvé.',
        },
        {
            selector:
                'BoundAttribute[name=/^(-moz-border-bottom-colors|-moz-border-left-colors|-moz-border-right-colors|-moz-border-top-colors|-ms-scrollbar-3dlight-color|-ms-scrollbar-arrow-color|-ms-scrollbar-base-color|-ms-scrollbar-darkshadow-color|-ms-scrollbar-face-color|-ms-scrollbar-highlight-color|-ms-scrollbar-shadow-color|-ms-scrollbar-track-color|-webkit-border-before|-webkit-border-before-color|-webkit-box-reflect|-webkit-mask|-webkit-mask-box-image|-webkit-mask-image|-webkit-tap-highlight-color|-webkit-text-fill-color|-webkit-text-stroke|-webkit-text-stroke-color|accent-color|backdrop-filter|background|background-color|background-image|border|border-block|border-block-color|border-block-end|border-block-end-color|border-block-start|border-block-start-color|border-bottom|border-bottom-color|border-color|border-image|border-image-source|border-inline|border-inline-color|border-inline-end|border-inline-end-color|border-inline-start|border-inline-start-color|border-left|border-left-color|border-right|border-right-color|border-top|border-top-color|box-shadow|caret|caret-color|color|column-rule|column-rule-color|content|fill|filter|flood-color|lighting-color|list-style|list-style-image|mask|mask-border|mask-border-source|mask-image|outline|outline-color|scrollbar-color|shape-outside|stop-color|stroke|stroke-color|text-decoration|text-decoration-color|text-emphasis|text-emphasis-color|text-shadow)$/i] LiteralPrimitive[value=/^\\s*(?:(?:#(?:[a-f0-9]{3,4}|[a-f0-9]{6}|[a-f0-9]{8})|-moz-activehyperlinktext|-moz-buttondefault|-moz-buttonhoverface|-moz-buttonhovertext|-moz-cellhighlight|-moz-cellhighlighttext|-moz-combobox|-moz-comboboxtext|-moz-default-background-color|-moz-default-color|-moz-dialog|-moz-dialogtext|-moz-dragtargetzone|-moz-eventreerow|-moz-field|-moz-fieldtext|-moz-html-cellhighlight|-moz-html-cellhighlighttext|-moz-hyperlinktext|-moz-mac-accentdarkestshadow|-moz-mac-accentdarkshadow|-moz-mac-accentface|-moz-mac-accentlightesthighlight|-moz-mac-accentlightshadow|-moz-mac-accentregularhighlight|-moz-mac-accentregularshadow|-moz-mac-chrome-active|-moz-mac-chrome-inactive|-moz-mac-focusring|-moz-mac-menuselect|-moz-mac-menushadow|-moz-mac-menutextselect|-moz-menubarhovertext|-moz-menubartext|-moz-menuhover|-moz-menuhovertext|-moz-nativehyperlinktext|-moz-oddtreerow|-moz-visitedhyperlinktext|-moz-win-communicationstext|-moz-win-mediatext|-webkit-activelink|-webkit-focus-ring-color|-webkit-link|-webkit-text|accentcolor|accentcolortext|activeborder|activecaption|activetext|aliceblue|antiquewhite|appworkspace|aqua|aquamarine|azure|background|beige|bisque|black|blanchedalmond|blue|blueviolet|brown|burlywood|buttonborder|buttonface|buttonhighlight|buttonshadow|buttontext|cadetblue|canvas|canvastext|captiontext|chartreuse|chocolate|coral|cornflowerblue|cornsilk|crimson|cyan|darkblue|darkcyan|darkgoldenrod|darkgray|darkgreen|darkgrey|darkkhaki|darkmagenta|darkolivegreen|darkorange|darkorchid|darkred|darksalmon|darkseagreen|darkslateblue|darkslategray|darkslategrey|darkturquoise|darkviolet|deeppink|deepskyblue|dimgray|dimgrey|dodgerblue|field|fieldtext|firebrick|floralwhite|forestgreen|fuchsia|gainsboro|ghostwhite|gold|goldenrod|gray|graytext|green|greenyellow|grey|highlight|highlighttext|honeydew|hotpink|inactiveborder|inactivecaption|inactivecaptiontext|indianred|indigo|infobackground|infotext|ivory|khaki|lavender|lavenderblush|lawngreen|lemonchiffon|lightblue|lightcoral|lightcyan|lightgoldenrodyellow|lightgray|lightgreen|lightgrey|lightpink|lightsalmon|lightseagreen|lightskyblue|lightslategray|lightslategrey|lightsteelblue|lightyellow|lime|limegreen|linen|linktext|magenta|mark|marktext|maroon|mediumaquamarine|mediumblue|mediumorchid|mediumpurple|mediumseagreen|mediumslateblue|mediumspringgreen|mediumturquoise|mediumvioletred|menu|menutext|midnightblue|mintcream|mistyrose|moccasin|navajowhite|navy|oldlace|olive|olivedrab|orange|orangered|orchid|palegoldenrod|palegreen|paleturquoise|palevioletred|papayawhip|peachpuff|peru|pink|plum|powderblue|purple|rebeccapurple|red|rosybrown|royalblue|saddlebrown|salmon|sandybrown|scrollbar|seagreen|seashell|selecteditem|selecteditemtext|sienna|silver|skyblue|slateblue|slategray|slategrey|snow|springgreen|steelblue|tan|teal|thistle|threeddarkshadow|threedface|threedhighlight|threedlightshadow|threedshadow|tomato|turquoise|violet|visitedtext|wheat|white|whitesmoke|window|windowframe|windowtext|yellow|yellowgreen)\\s*$|(?:rgb|rgba|hsl|hsla|hwb|lab|lch|oklab|oklch|color|color-mix|device-cmyk|light-dark)\\()/i]',
            message: 'Relier le dessin au rôle de données approuvé.',
        },
        {
            selector:
                ':matches(TextAttribute,BoundAttribute)[name=/^(font|font-family|font-size|font-weight|letter-spacing|line-height)$/i]',
            message: 'Définir la police via la charte.',
        },
        {
            selector: 'Element[name=/(?:^|:)feDropShadow$/i]',
            message: 'Choisir une élévation publiée.',
        },
        {
            selector:
                'TextAttribute[name=/^(filter|backdrop-filter)$/i][value=/\\bdrop-shadow\\(/i]',
            message: 'Choisir une élévation publiée.',
        },
        {
            selector:
                'BoundAttribute[name=/^(filter|backdrop-filter)$/i] LiteralPrimitive[value=/\\bdrop-shadow\\(/i]',
            message: 'Choisir une élévation publiée.',
        },
        {
            selector: 'Element[name=/^font$/i]',
            message: 'Remplacer la présentation historique par une classe.',
        },
        {
            selector:
                'Element[name=/^body$/i] > :matches(TextAttribute,BoundAttribute)[name=/^(text|link|vlink|alink|bgcolor|background)$/i]',
            message: 'Remplacer la présentation historique par une classe.',
        },
        {
            selector:
                'Element[name=/^table$/i] > :matches(TextAttribute,BoundAttribute)[name=/^(bgcolor|background|bordercolor)$/i]',
            message: 'Remplacer la présentation historique par une classe.',
        },
        {
            selector:
                'Element[name=/^thead$/i] > :matches(TextAttribute,BoundAttribute)[name=/^(bgcolor|background)$/i]',
            message: 'Remplacer la présentation historique par une classe.',
        },
        {
            selector:
                'Element[name=/^tbody$/i] > :matches(TextAttribute,BoundAttribute)[name=/^(bgcolor|background)$/i]',
            message: 'Remplacer la présentation historique par une classe.',
        },
        {
            selector:
                'Element[name=/^tfoot$/i] > :matches(TextAttribute,BoundAttribute)[name=/^(bgcolor|background)$/i]',
            message: 'Remplacer la présentation historique par une classe.',
        },
        {
            selector:
                'Element[name=/^tr$/i] > :matches(TextAttribute,BoundAttribute)[name=/^(bgcolor|background)$/i]',
            message: 'Remplacer la présentation historique par une classe.',
        },
        {
            selector:
                'Element[name=/^td$/i] > :matches(TextAttribute,BoundAttribute)[name=/^(bgcolor|background)$/i]',
            message: 'Remplacer la présentation historique par une classe.',
        },
        {
            selector:
                'Element[name=/^th$/i] > :matches(TextAttribute,BoundAttribute)[name=/^(bgcolor|background)$/i]',
            message: 'Remplacer la présentation historique par une classe.',
        },
        {
            selector:
                'Element[name=/^marquee$/i] > :matches(TextAttribute,BoundAttribute)[name=/^(bgcolor)$/i]',
            message: 'Remplacer la présentation historique par une classe.',
        },
        {
            selector:
                'Element[name=/^hr$/i] > :matches(TextAttribute,BoundAttribute)[name=/^(color)$/i]',
            message: 'Remplacer la présentation historique par une classe.',
        },
        {
            selector:
                'TextAttribute[name=/^(?:src|srcset|ngSrc|ngSrcset|action|formaction|poster|data|ping|background)$/i][value=/^(?:(?:https?|wss?):)?\\x2f\\x2f/i]',
            message: 'Utiliser une ressource admise de l’application.',
        },
        {
            selector:
                'BoundAttribute[name=/^(?:src|srcset|ngSrc|ngSrcset|action|formaction|poster|data|ping|background)$/i] LiteralPrimitive[value=/^(?:(?:https?|wss?):)?\\x2f\\x2f/i]',
            message: 'Utiliser une ressource admise de l’application.',
        },
        {
            selector:
                'BoundAttribute[name=/^(?:src|srcset|ngSrc|ngSrcset|action|formaction|poster|data|ping|background)$/i] Interpolation[strings.0=/^(?:(?:https?|wss?):)?\\x2f\\x2f/i]',
            message: 'Utiliser une ressource admise de l’application.',
        },
        {
            selector:
                'BoundAttribute[name=/^(?:src|srcset|ngSrc|ngSrcset|action|formaction|poster|data|ping|background)$/i] TemplateLiteralElement[text=/^(?:(?:https?|wss?):)?\\x2f\\x2f/i]',
            message: 'Utiliser une ressource admise de l’application.',
        },
        {
            selector:
                'Element[name=/^(?::svg:)?(?:use|image|feImage)$/i] > TextAttribute[name=/^(?:href|xlink:href|:xlink:href)$/i][value=/^(?:(?:https?|wss?):)?\\x2f\\x2f/i]',
            message: 'Utiliser une ressource admise de l’application.',
        },
        {
            selector:
                'Element[name=/^(?::svg:)?(?:use|image|feImage)$/i] > BoundAttribute[name=/^(?:href|xlink:href|:xlink:href)$/i] LiteralPrimitive[value=/^(?:(?:https?|wss?):)?\\x2f\\x2f/i]',
            message: 'Utiliser une ressource admise de l’application.',
        },
        {
            selector:
                'Element[name=/^(?::svg:)?(?:use|image|feImage)$/i] > BoundAttribute[name=/^(?:href|xlink:href|:xlink:href)$/i] Interpolation[strings.0=/^(?:(?:https?|wss?):)?\\x2f\\x2f/i]',
            message: 'Utiliser une ressource admise de l’application.',
        },
        {
            selector:
                'Element[name=/^(?::svg:)?(?:use|image|feImage)$/i] > BoundAttribute[name=/^(?:href|xlink:href|:xlink:href)$/i] TemplateLiteralElement[text=/^(?:(?:https?|wss?):)?\\x2f\\x2f/i]',
            message: 'Utiliser une ressource admise de l’application.',
        },
        {
            selector:
                'TextAttribute[name=/^href$|^(?:src|srcset|ngSrc|ngSrcset|action|formaction|poster|data|ping|background)$/i][value=/^\\x2fapi(?:\\x2f|$)/i]',
            message: 'Distinguer navigation et accès aux données.',
        },
        {
            selector:
                'BoundAttribute[name=/^href$|^(?:src|srcset|ngSrc|ngSrcset|action|formaction|poster|data|ping|background)$/i] LiteralPrimitive[value=/^\\x2fapi(?:\\x2f|$)/i]',
            message: 'Distinguer navigation et accès aux données.',
        },
        {
            selector:
                'BoundAttribute[name=/^href$|^(?:src|srcset|ngSrc|ngSrcset|action|formaction|poster|data|ping|background)$/i] Interpolation[strings.0=/^\\x2fapi(?:\\x2f|$)/i]',
            message: 'Distinguer navigation et accès aux données.',
        },
        {
            selector:
                'BoundAttribute[name=/^href$|^(?:src|srcset|ngSrc|ngSrcset|action|formaction|poster|data|ping|background)$/i] TemplateLiteralElement[text=/^\\x2fapi(?:\\x2f|$)/i]',
            message: 'Distinguer navigation et accès aux données.',
        },
        {
            selector: 'TextAttribute[value=/^\\s*javascript:/i]',
            message: 'Associer l’action à un bouton.',
        },
        {
            selector:
                'BoundAttribute LiteralPrimitive[value=/^\\s*javascript:/i]',
            message: 'Associer l’action à un bouton.',
        },
        {
            selector:
                'BoundAttribute Interpolation[strings.0=/^\\s*javascript:/i]',
            message: 'Associer l’action à un bouton.',
        },
        {
            selector:
                'BoundAttribute TemplateLiteralElement[text=/^\\s*javascript:/i]',
            message: 'Associer l’action à un bouton.',
        },
        {
            selector: 'BoundAttribute[name=/^innerHTML$/i]',
            message: 'Utiliser une interpolation Angular.',
        },
        {
            selector:
                ':matches(PropertyRead,SafePropertyRead)[name=/^(?:innerHTML|outerHTML|insertAdjacentHTML|setHTMLUnsafe|parseHTMLUnsafe|createContextualFragment)$/]',
            message: 'Utiliser une interpolation Angular.',
        },
        {
            selector:
                ':matches(KeyedRead,SafeKeyedRead) > LiteralPrimitive[value=/^(?:innerHTML|outerHTML|insertAdjacentHTML|setHTMLUnsafe|parseHTMLUnsafe|createContextualFragment)$/]',
            message: 'Utiliser une interpolation Angular.',
        },
        {
            selector:
                'Program[value=/<(?:style|link)(?=[\\s\\x2f>])/i]:not(:has(Element[name=/(?:^|:)(?:style|link)$/i]))',
            message: 'Retirer les balises style et link du fichier HTML.',
        },
        {
            selector:
                ':matches(PropertyRead,SafePropertyRead)[name=/^(?:ownerDocument|defaultView|getRootNode|composedPath|contentWindow|contentDocument)$/]',
            message: 'Transmettre la donnée du clic.',
        },
        {
            selector:
                ':matches(KeyedRead,SafeKeyedRead) > LiteralPrimitive[value=/^(?:ownerDocument|defaultView|getRootNode|composedPath|contentWindow|contentDocument)$/]',
            message: 'Transmettre la donnée du clic.',
        },
        {
            selector:
                ':matches(PropertyRead,SafePropertyRead)[name=/^(?:view|navigation|location|opener|parent|top)$/]:has(PropertyRead[name="$event"])',
            message: 'Transmettre la donnée du clic.',
        },
        {
            selector:
                ':matches(KeyedRead,SafeKeyedRead) > :matches(PropertyRead[name="$event"], :has(PropertyRead[name="$event"])).receiver',
            message: 'Transmettre la donnée du clic.',
        },
        {
            selector:
                'Element[name=/^meta$/i] > :matches(TextAttribute,BoundAttribute)[name=/^http-equiv$/i]',
            message: 'Décrire la transition au routeur.',
        },
        {
            selector:
                'Element[name=/^iframe$/i] > :matches(TextAttribute,BoundAttribute)[name=/^srcdoc$/i]',
            message: 'Composer le contenu dans la vue.',
        },
        {
            selector: 'Element[name=/^base$/i]',
            message: 'Conserver la base définie par la coque.',
        },
        {
            selector: 'Element[name=/(?:^|:)(?:style|link)$/i]',
            message: 'Retirer la feuille du sous-arbre rendu.',
        },
        {
            selector: 'TextAttribute[name="rel"][value=/\\bopener\\b/i]',
            message: 'Isoler l’onglet ouvert.',
        },
        {
            selector:
                'Element[name=/^(?:abbr|address|area|article|aside|b|base|bdi|bdo|blockquote|body|br|caption|cite|code|col|colgroup|data|dd|del|dfn|details|dialog|div|dl|dt|em|fieldset|figcaption|figure|footer|form|h1|h2|h3|h4|h5|h6|head|header|hgroup|hr|html|i|iframe|img|ins|kbd|label|legend|li|link|main|map|mark|menu|meta|meter|nav|noscript|object|ol|optgroup|output|p|param|picture|pre|progress|q|rp|rt|ruby|s|samp|script|section|small|source|span|strong|style|sub|sup|table|tbody|tfoot|thead|time|title|track|u|ul|var|wbr)$/i]:not(:has(> TextAttribute[name="role"][value=/^(?:button|checkbox|columnheader|combobox|grid|gridcell|link|listbox|menu|menubar|menuitem|menuitemcheckbox|menuitemradio|option|progressbar|radio|radiogroup|region|row|rowheader|scrollbar|searchbox|slider|spinbutton|switch|tab|tablist|tabpanel|textbox|toolbar|tree|treegrid|treeitem|doc-backlink|doc-biblioref|doc-glossref|doc-noteref)$/i]), :has(> BoundAttribute[name="role"])) > TextAttribute[name=/^tabindex$/i][value=/^\\s*\\d/]',
            message:
                'Donner un rôle de zone et un nom à l’arrêt de tabulation.',
        },
        {
            selector:
                'Element[name=/^(?:abbr|address|area|article|aside|b|base|bdi|bdo|blockquote|body|br|caption|cite|code|col|colgroup|data|dd|del|dfn|details|dialog|div|dl|dt|em|fieldset|figcaption|figure|footer|form|h1|h2|h3|h4|h5|h6|head|header|hgroup|hr|html|i|iframe|img|ins|kbd|label|legend|li|link|main|map|mark|menu|meta|meter|nav|noscript|object|ol|optgroup|output|p|param|picture|pre|progress|q|rp|rt|ruby|s|samp|script|section|small|source|span|strong|style|sub|sup|table|tbody|tfoot|thead|time|title|track|u|ul|var|wbr)$/i]:not(:has(> TextAttribute[name="role"][value=/^(?:button|checkbox|columnheader|combobox|grid|gridcell|link|listbox|menu|menubar|menuitem|menuitemcheckbox|menuitemradio|option|progressbar|radio|radiogroup|region|row|rowheader|scrollbar|searchbox|slider|spinbutton|switch|tab|tablist|tabpanel|textbox|toolbar|tree|treegrid|treeitem|doc-backlink|doc-biblioref|doc-glossref|doc-noteref)$/i]), :has(> BoundAttribute[name="role"])) > BoundAttribute[name=/^tabindex$/i]:has(LiteralPrimitive[value>=0]):not(:has(Conditional))',
            message:
                'Donner un rôle de zone et un nom à l’arrêt de tabulation.',
        },
        {
            selector:
                'Element:has(> TextAttribute[name="role"][value=/^(?:region|tabpanel)$/i]):not(:has(> :matches(TextAttribute, BoundAttribute)[name=/^aria-?label(?:ledby)?$/i])) > TextAttribute[name=/^tabindex$/i][value=/^\\s*\\d/]',
            message:
                'Donner un rôle de zone et un nom à l’arrêt de tabulation.',
        },
        {
            selector:
                'Element:has(> TextAttribute[name="role"][value=/^(?:region|tabpanel)$/i]):not(:has(> :matches(TextAttribute, BoundAttribute)[name=/^aria-?label(?:ledby)?$/i])) > BoundAttribute[name=/^tabindex$/i]:has(LiteralPrimitive[value>=0]):not(:has(Conditional))',
            message:
                'Donner un rôle de zone et un nom à l’arrêt de tabulation.',
        },
    ],
    patterns: [
        {
            regex: '^(?:axios(?:\\x2f.*)?|rxjs\\x2f(?:ajax|fetch|webSocket|internal)(?:\\x2f.*)?)$',
            message: 'Retirer le transport de la page.',
        },
        {
            regex: '^@angular/common/http(?:/|$)',
            message: 'Passer par la commande du socle.',
        },
        {
            regex: '^@angular/',
            importNamePattern: '^[ɵ_]',
            message: 'Importer une API publique Angular.',
        },
    ],
    paths: [
        {
            name: '@angular/common',
            importNames: ['XhrFactory'],
            message: 'Passer par la commande du socle.',
        },
    ],
    rules: {
        'no-restricted-globals': [
            'error',
            {
                globals: [
                    {
                        name: 'window',
                        message: 'Limiter la lecture au contexte local.',
                    },
                    {
                        name: 'self',
                        message: 'Limiter la lecture au contexte local.',
                    },
                    {
                        name: 'globalThis',
                        message: 'Limiter la lecture au contexte local.',
                    },
                    {
                        name: 'Window',
                        message: 'Limiter la lecture au contexte local.',
                    },
                    {
                        name: 'top',
                        message: 'Limiter la lecture au contexte local.',
                    },
                    {
                        name: 'parent',
                        message: 'Limiter la lecture au contexte local.',
                    },
                    {
                        name: 'frames',
                        message: 'Limiter la lecture au contexte local.',
                    },
                    {
                        name: 'opener',
                        message: 'Limiter la lecture au contexte local.',
                    },
                    {
                        name: 'frameElement',
                        message: 'Limiter la lecture au contexte local.',
                    },
                    {
                        name: 'fetch',
                        message: 'Utiliser une lecture ou commande publiée.',
                    },
                    {
                        name: 'XMLHttpRequest',
                        message: 'Utiliser une lecture ou commande publiée.',
                    },
                    {
                        name: 'WebSocket',
                        message: 'Utiliser une lecture ou commande publiée.',
                    },
                    {
                        name: 'EventSource',
                        message: 'Utiliser une lecture ou commande publiée.',
                    },
                    {
                        name: 'WebTransport',
                        message: 'Utiliser une lecture ou commande publiée.',
                    },
                    {
                        name: 'RTCPeerConnection',
                        message: 'Utiliser une lecture ou commande publiée.',
                    },
                    {
                        name: 'Worker',
                        message: 'Déléguer la communication au socle.',
                    },
                    {
                        name: 'SharedWorker',
                        message: 'Déléguer la communication au socle.',
                    },
                    {
                        name: 'open',
                        message: 'Naviguer avec le routeur de la pile.',
                    },
                    {
                        name: 'history',
                        message: 'Naviguer avec le routeur de la pile.',
                    },
                    {
                        name: 'navigation',
                        message: 'Naviguer avec le routeur de la pile.',
                    },
                    {
                        name: 'localStorage',
                        message:
                            'Garder la saisie en mémoire ou demander une capacité.',
                    },
                    {
                        name: 'sessionStorage',
                        message:
                            'Garder la saisie en mémoire ou demander une capacité.',
                    },
                    {
                        name: 'indexedDB',
                        message:
                            'Garder la saisie en mémoire ou demander une capacité.',
                    },
                    {
                        name: 'caches',
                        message:
                            'Garder la saisie en mémoire ou demander une capacité.',
                    },
                    {
                        name: 'cookieStore',
                        message:
                            'Garder la saisie en mémoire ou demander une capacité.',
                    },
                    {
                        name: 'console',
                        message:
                            'Employer le journal de développement du socle.',
                    },
                    {
                        name: 'CSSStyleSheet',
                        message: 'Changer une classe plutôt que la feuille.',
                    },
                ],
                checkGlobalObject: true,
            },
        ],
        'no-restricted-properties': [
            'error',
            {
                property: 'sendBeacon',
                message: 'Laisser les tâches réseau et le worker à la coque.',
            },
            {
                property: 'serviceWorker',
                message: 'Laisser les tâches réseau et le worker à la coque.',
            },
            { property: 'cookie', message: 'Passer par la session publique.' },
            {
                property: 'localStorage',
                message:
                    'Garder la saisie en mémoire ou demander une capacité.',
            },
            {
                property: 'sessionStorage',
                message:
                    'Garder la saisie en mémoire ou demander une capacité.',
            },
            {
                property: 'indexedDB',
                message:
                    'Garder la saisie en mémoire ou demander une capacité.',
            },
            {
                property: 'cookieStore',
                message:
                    'Garder la saisie en mémoire ou demander une capacité.',
            },
            {
                property: 'defaultView',
                message: 'Lire uniquement la donnée utile de l’événement.',
            },
            {
                property: 'contentWindow',
                message: 'Lire uniquement la donnée utile de l’événement.',
            },
            {
                property: 'contentDocument',
                message: 'Lire uniquement la donnée utile de l’événement.',
            },
            { property: 'srcdoc', message: 'Composer le contenu dans la vue.' },
            {
                property: 'innerHTML',
                message: 'Rendre le contenu comme texte.',
            },
            {
                property: 'outerHTML',
                message: 'Rendre le contenu comme texte.',
            },
            {
                property: 'insertAdjacentHTML',
                message: 'Rendre le contenu comme texte.',
            },
            {
                property: 'setHTMLUnsafe',
                message: 'Rendre le contenu comme texte.',
            },
            {
                property: 'parseHTMLUnsafe',
                message: 'Rendre le contenu comme texte.',
            },
            {
                property: 'createContextualFragment',
                message: 'Rendre le contenu comme texte.',
            },
            {
                property: 'styleSheets',
                message: 'Changer une classe plutôt que la feuille.',
            },
            {
                property: 'adoptedStyleSheets',
                message: 'Changer une classe plutôt que la feuille.',
            },
            {
                property: 'insertRule',
                message: 'Changer une classe plutôt que la feuille.',
            },
            {
                property: 'deleteRule',
                message: 'Changer une classe plutôt que la feuille.',
            },
            {
                property: 'replaceSync',
                message: 'Changer une classe plutôt que la feuille.',
            },
            {
                property: 'attributeStyleMap',
                message: 'Activer une classe au lieu de modifier le style.',
            },
        ],
        'no-eval': 'error',
        'no-new-func': 'error',
        'no-script-url': 'error',
        '@typescript-eslint/no-deprecated': 'error',
        '@typescript-eslint/ban-ts-comment': [
            'error',
            {
                'ts-check': true,
                'ts-ignore': true,
                'ts-expect-error': true,
                'ts-nocheck': true,
            },
        ],
    },
};

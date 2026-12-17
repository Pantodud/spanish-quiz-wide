async function __qbjs_run() {
async function __qblib_github_sync_js() {
/* global constants: */ 
/* shared variables: */ 
/* static method variables: */ 
async function main() {

/* implicit variables: */ 
} await main();

}
var GitHubSync = await __qblib_github_sync_js();
/* global constants: */ const CSV_FILE  =   "spanish_dict.csv"; const STATS_FILE  =   "study_stats.csv"; const MAX_ENTRIES  =    50000; const MAX_SEARCH_RESULTS  =    200; const MAX_BTNS  =    95; const LIST_ROWS  =    6; 
/* shared variables: */ var dict = QB.initArray([0], {spanish:'',english:'',weight:0,missed:0}); var dictCount = 0; var filteredIdx = QB.initArray([0], 0); var filteredCount = 0; var totalMatches = 0; var btns = QB.initArray([0], {x:0,y:0,w:0,h:0,label:'',action:'',param:''}); var btnCount = 0; var appMode = 0; var searchQuery = ''; var scrollOffset = 0; var selectedEntry = 0; var statusMsg = ''; var statusIsError = 0; var quizDirection = 0; var missedOnlyMode = 0; var quizQuestionIdx = 0; var lastQuestionIdx = 0; var quizChoices = QB.initArray([0], 0); var quizCorrectSlot = 0; var quizPickedSlot = 0; var quizScore = 0; var quizTotal = 0; var spellInput = ''; var spellShiftOn = 0; var spellChecked = 0; var spellWasCorrect = 0; var spellHintsUsed = 0; var addSpanish = ''; var addEnglish = ''; var addActiveField = 0; 
/* static method variables: */ 
async function main() {
QB.start(); QB.setTypeMap({ GXPOSITION:[{ name: 'x', type: 'LONG' }, { name: 'y', type: 'LONG' }], GXDEVICEINPUT:[{ name: 'deviceId', type: 'INTEGER' }, { name: 'deviceType', type: 'INTEGER' }, { name: 'inputType', type: 'INTEGER' }, { name: 'inputId', type: 'INTEGER' }, { name: 'inputValue', type: 'INTEGER' }], FETCHRESPONSE:[{ name: 'ok', type: 'INTEGER' }, { name: 'status', type: 'INTEGER' }, { name: 'statusText', type: 'STRING' }, { name: 'text', type: 'STRING' }], DICTENTRY:[{ name: 'spanish', type: 'STRING' }, { name: 'english', type: 'STRING' }, { name: 'weight', type: 'INTEGER' }, { name: 'missed', type: 'INTEGER' }], UIBTN:[{ name: 'x', type: 'INTEGER' }, { name: 'y', type: 'INTEGER' }, { name: 'w', type: 'INTEGER' }, { name: 'h', type: 'INTEGER' }, { name: 'label', type: 'STRING' }, { name: 'action', type: 'STRING' }, { name: 'param', type: 'STRING' }]});
    await GX.registerGameEvents(function(e){});
    QB.sub_Screen(0);

QB.setData(["Muchas gracias" , "Thank you very much","Por favor" , "Please","La biblioteca" , "The library","END_DATA" , "END_DATA"]);
QB.setDataLabel('STARTERDICTDATA',  0);
/* implicit variables: */ 
   QB.resizeArray(dict, [{l: 1,u: MAX_ENTRIES}], {spanish:'',english:'',weight:0,missed:0}, false);  /* DICTENTRY */ 
   dictCount = 0;  /* LONG */ 
   QB.resizeArray(filteredIdx, [{l: 1,u: MAX_SEARCH_RESULTS}], 0, false);  /* LONG */ 
   filteredCount = 0;  /* INTEGER */ 
   totalMatches = 0;  /* LONG */ 
   QB.resizeArray(btns, [{l: 1,u: MAX_BTNS}], {x:0,y:0,w:0,h:0,label:'',action:'',param:''}, false);  /* UIBTN */ 
   btnCount = 0;  /* INTEGER */ 
   appMode = 0;  /* INTEGER */ 
   searchQuery = '';  /* STRING */ 
   scrollOffset = 0;  /* INTEGER */ 
   selectedEntry = 0;  /* LONG */ 
   statusMsg = '';  /* STRING */ 
   statusIsError = 0;  /* INTEGER */ 
   quizDirection = 0;  /* INTEGER */ 
   missedOnlyMode = 0;  /* INTEGER */ 
   quizQuestionIdx = 0;  /* LONG */ 
   lastQuestionIdx = 0;  /* LONG */ 
   QB.resizeArray(quizChoices, [{l: 1,u: 4}], 0, false);  /* LONG */ 
   quizCorrectSlot = 0;  /* INTEGER */ 
   quizPickedSlot = 0;  /* INTEGER */ 
   quizScore = 0;  /* LONG */ 
   quizTotal = 0;  /* LONG */ 
   spellInput = '';  /* STRING */ 
   spellShiftOn = 0;  /* INTEGER */ 
   spellChecked = 0;  /* INTEGER */ 
   spellWasCorrect = 0;  /* INTEGER */ 
   spellHintsUsed = 0;  /* INTEGER */ 
   addSpanish = '';  /* STRING */ 
   addEnglish = '';  /* STRING */ 
   addActiveField = 0;  /* INTEGER */ 
   QB.sub_Randomize(false, QB.func_Timer())
   QB.sub_Screen( (QB.func__NewImage(  960,    740,    32)));
   QB.sub__Title( "Spanish Dictionary & Trainer");
   appMode = Math.round(  1 );
   searchQuery = "";
   scrollOffset = Math.round(  0 );
   selectedEntry = Math.round(  0 );
   quizDirection = Math.round(  1 );
   missedOnlyMode = Math.round(  0 );
   quizQuestionIdx = Math.round(  0 );
   lastQuestionIdx = Math.round(  0 );
   quizScore = Math.round(  0 );
   quizTotal = Math.round(  0 );
   spellInput = "";
   spellShiftOn = Math.round(  0 );
   spellChecked = Math.round(  0 );
   spellWasCorrect = Math.round(  0 );
   spellHintsUsed = Math.round(  0 );
   addSpanish = "";
   addEnglish = "";
   addActiveField = Math.round(  1 );
   // GitHubSync.SyncOnStartup
   await sub_InitOrLoadDictionary();
   await sub_LoadStudyStats(  STATS_FILE);
   await sub_ApplySearchFilter();
   if ( dictCount >=  4) {
      await sub_SetupNewQuizQuestion();
   }
   await sub_MainLoop();
   QB.halt(); return;
/* implicit variables: */ 
QB.end();
} await main();

async function sub_MainLoop() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var mx = 0;  /* INTEGER */ var my = 0;  /* INTEGER */ var mb = 0;  /* INTEGER */ 
   var prevMb = 0;  /* INTEGER */ var i = 0;  /* INTEGER */ 
   var ___v7641413 = 0; ___l0: do { if (QB.halted()) { return; }___v7641413++;   if (___v7641413 % 100 == 0) { await QB.autoLimit(); }
      await QB.sub__Limit(  60);
      var ___v1068624 = 0; ___l3576428: while (QB.func__MouseInput()) { if (QB.halted()) { return; }___v1068624++;   if (___v1068624 % 100 == 0) { await QB.autoLimit(); }
         mx = Math.round( QB.func__MouseX() );
         my = Math.round( QB.func__MouseY() );
         mb = Math.round( (QB.func__MouseButton(  1)) );
         if ( mb ==   - 1 &  prevMb ==   0) {
            if ( appMode ==   1 &  mx >=  20 &  mx <=  725 &  my >=  210 &  my <=  402) {
               var clickedRow = 0;  /* INTEGER */ 
               clickedRow = Math.round(  QB.func_Fix(QB.func_Cint(( my -  210)  ) / QB.func_Cint(   32)) +  1 +  scrollOffset );
               if ( clickedRow >=  1 &  clickedRow <=  filteredCount) {
                  selectedEntry = Math.round( QB.arrayValue(filteredIdx, [ clickedRow]).value );
               }
            } else if ( appMode ==   4) {
               if ( mx >=  20 &  mx <=  725 &  my >=  130 &  my <=  176) {
                  addActiveField = Math.round(  1 );
               } else if ( mx >=  20 &  mx <=  725 &  my >=  205 &  my <=  251) {
                  addActiveField = Math.round(  2 );
               }
            }
            var ___v480418 = 0; ___l7075312: for ( i=  1; (1 > 0) ? ( i <=  btnCount) : ( i >=  btnCount);  i+=1) { if (QB.halted()) { return; } ___v480418++;   if (___v480418 % 100 == 0) { await QB.autoLimit(); }
               if ( mx >= QB.arrayValue(btns, [ i]).value .x &  mx <= QB.arrayValue(btns, [ i]).value .x + QB.arrayValue(btns, [ i]).value .w) {
                  if ( my >= QB.arrayValue(btns, [ i]).value .y &  my <= QB.arrayValue(btns, [ i]).value .y + QB.arrayValue(btns, [ i]).value .h) {
                     await sub_HandleButtonClick( QB.arrayValue(btns, [ i]).value .action,   QB.arrayValue(btns, [ i]).value .param);
                     break ___l7075312;
                  }
               }
            } 
         }
         prevMb = Math.round(  mb );
      }
      await sub_DrawScreen();
      QB.sub__Display();
   } while ((1));
}
async function sub_HandleButtonClick(act/*STRING*/,param/*STRING*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var slot = 0;  /* INTEGER */ var mCount = 0;  /* LONG */ var ch = '';  /* STRING */ 
   var i = 0;  /* LONG */ 
   ___v7288614: { var ___v5364588 =  act; 
      if (___v5364588 == "MODE_DICT") {___v6161923: { 
      appMode = Math.round(  1 );
      statusIsError = Math.round(  0 );
      statusMsg = "Dictionary Mode: Tap an accent button to filter entries.";
      } } else if (___v5364588 == "MODE_QUIZ") {___v2480838: { 
      if ( dictCount < 4) {
         statusIsError = Math.round(  1 );
         statusMsg = "Add at least 4 entries to start Multiple-Choice Quiz.";
      } else {
         appMode = Math.round(  2 );
         statusIsError = Math.round(  0 );
         if ( quizQuestionIdx ==   0) {
            await sub_SetupNewQuizQuestion();
         }
         statusMsg = "Multiple-Choice Quiz: Tap the matching translation.";
      }
      } } else if (___v5364588 == "MODE_SPELL") {___v4082566: { 
      appMode = Math.round(  3 );
      statusIsError = Math.round(  0 );
      if ( quizQuestionIdx ==   0) {
         await sub_SetupNewQuizQuestion();
      }
      statusMsg = "Spelling Test: Use the Spanish keyboard below or tap HINT.";
      } } else if (___v5364588 == "MODE_ADD") {___v9476965: { 
      appMode = Math.round(  4 );
      statusIsError = Math.round(  0 );
      statusMsg = "Add New Entry: Type Spanish & English, then tap SAVE ENTRY.";
      } } else if (___v5364588 == "GH_CONFIG") {___v7070014: { 
      // GitHubSync.Configure
      } } else if (___v5364588 == "ADD_CHAR") {___v9837131: { 
      searchQuery =  searchQuery +  param;
      await sub_ApplySearchFilter();
      } } else if (___v5364588 == "BKSP_SEARCH") {___v4271988: { 
      if ((QB.func_Len(  searchQuery))  > 0) {
         searchQuery = (QB.func_Left(  searchQuery,   (QB.func_Len(  searchQuery))  -  1));
         await sub_ApplySearchFilter();
      }
      } } else if (___v5364588 == "CLEAR_SEARCH") {___v4633799: { 
      searchQuery = "";
      await sub_ApplySearchFilter();
      } } else if (___v5364588 == "SCROLL_UP") {___v6924219: { 
      if ( scrollOffset > 0) {
         scrollOffset = Math.round(  scrollOffset -  1 );
      }
      } } else if (___v5364588 == "SCROLL_DOWN") {___v6800396: { 
      if ( scrollOffset +  LIST_ROWS < filteredCount) {
         scrollOffset = Math.round(  scrollOffset +  1 );
      }
      } } else if (___v5364588 == "TOGGLE_DIR") {___v6304556: { 
      quizDirection = Math.round(  3 -  quizDirection );
      quizScore = Math.round(  0 );
      quizTotal = Math.round(  0 );
      await sub_SetupNewQuizQuestion();
      } } else if (___v5364588 == "TOGGLE_POOL") {___v2269004: { 
      if ( missedOnlyMode ==   0) {
         mCount = Math.round( await func_CountMissedWords() );
         if ( mCount ==   0) {
            statusIsError = Math.round(  1 );
            statusMsg = "No missed words right now!";
         } else {
            missedOnlyMode = Math.round(  1 );
            lastQuestionIdx = Math.round(  0 );
            await sub_SetupNewQuizQuestion();
         }
      } else {
         missedOnlyMode = Math.round(  0 );
         await sub_SetupNewQuizQuestion();
      }
      } } else if (___v5364588 == "RESET_STATS") {___v5319874: { 
      var ___v2788304 = 0; ___l209622: for ( i=  1; (1 > 0) ? ( i <=  dictCount) : ( i >=  dictCount);  i+=1) { if (QB.halted()) { return; } ___v2788304++;   if (___v2788304 % 100 == 0) { await QB.autoLimit(); }
         QB.arrayValue(dict, [ i]).value .weight = Math.round(  3 );
         QB.arrayValue(dict, [ i]).value .missed = Math.round(  0 );
      } 
      missedOnlyMode = Math.round(  0 );
      quizScore = Math.round(  0 );
      quizTotal = Math.round(  0 );
      await sub_SaveStudyStats(  STATS_FILE);
      await sub_SetupNewQuizQuestion();
      statusIsError = Math.round(  0 );
      statusMsg = "Spaced-repetition stats reset.";
      } } else if (___v5364588 == "QUIZ_CHOICE") {___v5183483: { 
      if ( quizPickedSlot ==   0) {
         slot = Math.round( (QB.func_Val(  param)) );
         quizPickedSlot = Math.round(  slot );
         quizTotal = Math.round(  quizTotal +  1 );
         if ( slot ==   quizCorrectSlot) {
            quizScore = Math.round(  quizScore +  1 );
            await sub_RecordMasteryResult(  quizQuestionIdx,    1);
            statusIsError = Math.round(  0 );
            statusMsg = "CORRECT! Tap NEXT QUESTION.";
         } else {
            await sub_RecordMasteryResult(  quizQuestionIdx,    0);
            statusIsError = Math.round(  1 );
            statusMsg = "INCORRECT. Added to Missed Queue.";
         }
      }
      } } else if (___v5364588 == "NEXT_Q") {___v1979270: { 
      await sub_AdvanceAfterQuestion();
      } } else if (___v5364588 == "VK_CHAR") {___v6522939: { 
      ch =  param;
      if ( spellShiftOn ==   1) {
         ch = (await func_ToSpanishUpper(  ch));
      }
      if ( appMode ==   3 &  spellChecked ==   0) {
         spellInput =  spellInput +  ch;
      } else if ( appMode ==   4) {
         if ( addActiveField ==   1) {
            addSpanish =  addSpanish +  ch;
         } else {
            addEnglish =  addEnglish +  ch;
         }
      }
      if ( spellShiftOn ==   1) {
         spellShiftOn = Math.round(  0 );
      }
      } } else if (___v5364588 == "VK_SHIFT") {___v7473842: { 
      spellShiftOn = Math.round(  1 -  spellShiftOn );
      } } else if (___v5364588 == "VK_SPACE") {___v2750404: { 
      if ( appMode ==   3 &  spellChecked ==   0) {
         spellInput =  spellInput + " ";
      } else if ( appMode ==   4) {
         if ( addActiveField ==   1) {
            addSpanish =  addSpanish + " ";
         } else {
            addEnglish =  addEnglish + " ";
         }
      }
      } } else if (___v5364588 == "VK_BKSP") {___v6907899: { 
      if ( appMode ==   3 &  spellChecked ==   0 & (QB.func_Len(  spellInput))  > 0) {
         spellInput = (QB.func_Left(  spellInput,   (QB.func_Len(  spellInput))  -  1));
      } else if ( appMode ==   4) {
         if ( addActiveField ==   1 & (QB.func_Len(  addSpanish))  > 0) {
            addSpanish = (QB.func_Left(  addSpanish,   (QB.func_Len(  addSpanish))  -  1));
         } else if ( addActiveField ==   2 & (QB.func_Len(  addEnglish))  > 0) {
            addEnglish = (QB.func_Left(  addEnglish,   (QB.func_Len(  addEnglish))  -  1));
         }
      }
      } } else if (___v5364588 == "VK_CLEAR") {___v1348867: { 
      if ( appMode ==   3 &  spellChecked ==   0) {
         spellInput = "";
      } else if ( appMode ==   4) {
         addSpanish = "";
         addEnglish = "";
         addActiveField = Math.round(  1 );
      }
      } } else if (___v5364588 == "VK_SWITCH") {___v6660608: { 
      addActiveField = Math.round(  3 -  addActiveField );
      } } else if (___v5364588 == "VK_HINT") {___v6696454: { 
      if ( spellChecked ==   0) {
         await sub_ShowSpellingHint();
      }
      } } else if (___v5364588 == "VK_SUBMIT") {___v3050709: { 
      if ( spellChecked ==   0) {
         await sub_GradeSpellingAnswer();
      } else {
         await sub_AdvanceAfterQuestion();
      }
      } } else if (___v5364588 == "SAVE_NEW_WORD") {___v1477568: { 
      await sub_SaveNewDictionaryEntry();
    }  } } 
}
async function sub_SaveNewDictionaryEntry() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var sClean = '';  /* STRING */ var eClean = '';  /* STRING */ 
   sClean = (QB.func__Trim(  addSpanish));
   eClean = (QB.func__Trim(  addEnglish));
   if ((QB.func_Len(  sClean))  ==   0 | (QB.func_Len(  eClean))  ==   0) {
      statusIsError = Math.round(  1 );
      statusMsg = "Enter both a Spanish phrase and English definition.";
      return;
   }
   if ( dictCount >=  MAX_ENTRIES) {
      statusIsError = Math.round(  1 );
      statusMsg = "Dictionary limit ("  + (QB.func__Trim( (QB.func_Str(  MAX_ENTRIES))))  + ") reached.";
      return;
   }
   dictCount = Math.round(  dictCount +  1 );
   QB.arrayValue(dict, [ dictCount]).value .spanish =  sClean;
   QB.arrayValue(dict, [ dictCount]).value .english =  eClean;
   QB.arrayValue(dict, [ dictCount]).value .weight = Math.round(  3 );
   QB.arrayValue(dict, [ dictCount]).value .missed = Math.round(  0 );
   await sub_SaveFullDictionaryCSV();
   // GitHubSync.PushCSV sClean, eClean
   await sub_ApplySearchFilter();
   addSpanish = "";
   addEnglish = "";
   addActiveField = Math.round(  1 );
   statusIsError = Math.round(  0 );
   statusMsg = "SAVED & SYNCING (#"  + (QB.func__Trim( (QB.func_Str(  dictCount))))  + "): "  +  sClean + " -> "  +  eClean;
}
async function sub_ShowSpellingHint() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var targetAns = '';  /* STRING */ var masked = '';  /* STRING */ var c = '';  /* STRING */ 
   var i = 0;  /* INTEGER */ var targetLen = 0;  /* INTEGER */ 
   targetAns = (QB.func__Trim( QB.arrayValue(dict, [ quizQuestionIdx]).value .spanish));
   targetLen = Math.round( (QB.func_Len(  targetAns)) );
   if ( targetLen ==   0) {
      return;
   }
   if ( spellHintsUsed < targetLen) {
      spellHintsUsed = Math.round(  spellHintsUsed +  1 );
      var ___v9383081 = 0; ___l3103119: while ( spellHintsUsed < targetLen & (QB.func_Mid(  targetAns,    spellHintsUsed,    1))  ==  " ") { if (QB.halted()) { return; }___v9383081++;   if (___v9383081 % 100 == 0) { await QB.autoLimit(); }
         spellHintsUsed = Math.round(  spellHintsUsed +  1 );
      }
   }
   if ((QB.func_Len(  spellInput))  ==   0 &  spellHintsUsed >=  1) {
      spellInput = (QB.func_Left(  targetAns,    1));
   }
   masked = "";
   var ___v9412093 = 0; ___l1448348: for ( i=  1; (1 > 0) ? ( i <=  targetLen) : ( i >=  targetLen);  i+=1) { if (QB.halted()) { return; } ___v9412093++;   if (___v9412093 % 100 == 0) { await QB.autoLimit(); }
      c = (QB.func_Mid(  targetAns,    i,    1));
      if ( i <=  spellHintsUsed |  c ==  " " ) {
         masked =  masked +  c;
      } else {
         masked =  masked + "_";
      }
   } 
   statusIsError = Math.round(  0 );
   statusMsg = "HINT ("  + (QB.func__Trim( (QB.func_Str(  spellHintsUsed))))  + "/"  + (QB.func__Trim( (QB.func_Str(  targetLen))))  + "): "  +  masked;
}
async function sub_AdvanceAfterQuestion() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   if ( missedOnlyMode ==   1 & await func_CountMissedWords() ==   0) {
      missedOnlyMode = Math.round(  0 );
      await sub_SetupNewQuizQuestion();
      statusIsError = Math.round(  0 );
      statusMsg = "All missed words cleared! Returned to All-Words mode.";
   } else {
      await sub_SetupNewQuizQuestion();
   }
}
async function sub_RecordMasteryResult(idx/*LONG*/,isCorrect/*INTEGER*/) {
if (QB.halted()) { return; }; idx = Math.round(idx); isCorrect = Math.round(isCorrect); 
/* implicit variables: */ 
   if ( isCorrect ==   1) {
      if (QB.arrayValue(dict, [ idx]).value .weight > 1) {
         QB.arrayValue(dict, [ idx]).value .weight = Math.round( QB.arrayValue(dict, [ idx]).value .weight -  1 );
      }
      QB.arrayValue(dict, [ idx]).value .missed = Math.round(  0 );
   } else {
      QB.arrayValue(dict, [ idx]).value .weight = Math.round( QB.arrayValue(dict, [ idx]).value .weight +  4 );
      if (QB.arrayValue(dict, [ idx]).value .weight > 20) {
         QB.arrayValue(dict, [ idx]).value .weight = Math.round(  20 );
      }
      QB.arrayValue(dict, [ idx]).value .missed = Math.round(  1 );
   }
   await sub_SaveStudyStats(  STATS_FILE);
}
async function sub_GradeSpellingAnswer() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var userAns = '';  /* STRING */ var targetAns = '';  /* STRING */ 
   var userLower = '';  /* STRING */ var targetLower = '';  /* STRING */ 
   userAns = (QB.func__Trim(  spellInput));
   targetAns = (QB.func__Trim( QB.arrayValue(dict, [ quizQuestionIdx]).value .spanish));
   if ((QB.func_Len(  userAns))  ==   0) {
      statusIsError = Math.round(  1 );
      statusMsg = "Type your Spanish spelling (or tap HINT) first.";
      return;
   }
   spellChecked = Math.round(  1 );
   quizTotal = Math.round(  quizTotal +  1 );
   userLower = (await func_ToSpanishLower(  userAns));
   targetLower = (await func_ToSpanishLower(  targetAns));
   if ( userLower ==   targetLower) {
      spellWasCorrect = Math.round(  1 );
      quizScore = Math.round(  quizScore +  1 );
      await sub_RecordMasteryResult(  quizQuestionIdx,    1);
      statusIsError = Math.round(  0 );
      statusMsg = "EXACT MATCH! Tap NEXT WORD.";
   } else {
      spellWasCorrect = Math.round(  0 );
      await sub_RecordMasteryResult(  quizQuestionIdx,    0);
      statusIsError = Math.round(  1 );
      if ((await func_StripAccentsLower(  userLower))  ==  (await func_StripAccentsLower(  targetLower)) ) {
         statusMsg = "ALMOST! Check accents -> Correct: "  +  targetAns;
      } else {
         statusMsg = "INCORRECT -> Correct: "  +  targetAns;
      }
   }
}
async function sub_InitOrLoadDictionary() {
if (QB.halted()) { return; };
/* implicit variables: */
   var ff = 0;  /* INTEGER */ var lineNum = 0;  /* LONG */
   var sVal = '';  /* STRING */ var eVal = '';  /* STRING */
   dictCount = Math.round(  0 );

   try {
      // Bypass QBJS virtual filesystem and fetch the raw .csv as strict UTF-8
      const response = await fetch(CSV_FILE + "?v=" + Date.now(), { cache: "no-store" });
      if (!response.ok) {
         throw new Error("CSV fetch failed with HTTP " + response.status);
      }
      const buffer = await response.arrayBuffer();
      const text = new TextDecoder("utf-8").decode(buffer).replace(/^\uFEFF/, "");
      const lines = text.split(/\r?\n/);

      lineNum = Math.round(  0 );
      for (let k = 0; k < lines.length && dictCount < MAX_ENTRIES; k++) {
         if (QB.halted()) { return; }
         if (k % 100 === 0) { await QB.autoLimit(); }

         const row = lines[k].trim();
         if (!row) continue;

         // Matches "spanish","english" (quoted) OR spanish,english (unquoted)
         const m = row.match(/^\s*(?:"([^"]*)"|([^,]*))\s*,\s*(?:"([^"]*)"|([^,]*))\s*$/);
         if (!m) continue;

         sVal = (m[1] !== undefined ? m[1] : m[2] || "").trim().normalize("NFC");
         eVal = (m[3] !== undefined ? m[3] : m[4] || "").trim().normalize("NFC");

         lineNum = Math.round(  lineNum +  1 );
         if (lineNum == 1 && (QB.func_UCase(sVal)) == "SPANISH" && (QB.func_UCase(eVal)) == "ENGLISH") {
            continue;
         }
         if (sVal.length > 0 && eVal.length > 0) {
            dictCount = Math.round(  dictCount +  1 );
            QB.arrayValue(dict, [ dictCount]).value.spanish = sVal;
            QB.arrayValue(dict, [ dictCount]).value.english = eVal;
            QB.arrayValue(dict, [ dictCount]).value.weight = Math.round(  3 );
            QB.arrayValue(dict, [ dictCount]).value.missed = Math.round(  0 );
         }
      }

      statusMsg = "Loaded" + (QB.func_Str(dictCount)) + " entries via UTF-8 fetch.";
      return;
   } catch (err) {
      // Fallback: if the .csv file cannot be fetched (e.g., offline), load STARTERDICTDATA
      console.warn("UTF-8 CSV fetch failed, using starter data:", err);
      QB.sub_Restore('STARTERDICTDATA');
      var ___v4587751 = 0; ___l2417220: do { if (QB.halted()) { return; }___v4587751++;   if (___v4587751 % 100 == 0) { await QB.autoLimit(); }
         var ___v8893418 = new Array( 2); QB.sub_Read(___v8893418);  sVal = ___v8893418[ 0];  eVal = ___v8893418[ 1];
         if ( sVal ==  "END_DATA" ) {
            break ___l2417220;
         }
         if ( dictCount < MAX_ENTRIES) {
            dictCount = Math.round(  dictCount +  1 );
            QB.arrayValue(dict, [ dictCount]).value .spanish =  String(sVal).replace(/^\uFEFF/, "").normalize("NFC");
            QB.arrayValue(dict, [ dictCount]).value .english =  String(eVal).normalize("NFC");
            QB.arrayValue(dict, [ dictCount]).value .weight = Math.round(  3 );
            QB.arrayValue(dict, [ dictCount]).value .missed = Math.round(  0 );
         }
      } while ((1));
      await sub_SaveFullDictionaryCSV();
      statusMsg = "Loaded" + (QB.func_Str(dictCount)) + " starter entries into offline storage.";
      return;
   }
}
async function sub_SaveFullDictionaryCSV() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var ff = 0;  /* INTEGER */ var i = 0;  /* LONG */ 
   ff = Math.round( QB.func_FreeFile() );
   await QB.sub_Open(CSV_FILE, QB.OUTPUT, ff);
   await QB.sub_PrintToFile(ff, [  (QB.func_Chr(  34))  + "Spanish"  + (QB.func_Chr(  34))  + ","  + (QB.func_Chr(  34))  + "English"  + (QB.func_Chr(  34))]);
   var ___v1962776 = 0; ___l8086727: for ( i=  1; (1 > 0) ? ( i <=  dictCount) : ( i >=  dictCount);  i+=1) { if (QB.halted()) { return; } ___v1962776++;   if (___v1962776 % 100 == 0) { await QB.autoLimit(); }
      await QB.sub_PrintToFile(ff, [  (QB.func_Chr(  34))  + QB.arrayValue(dict, [ i]).value .spanish + (QB.func_Chr(  34))  + ","  + (QB.func_Chr(  34))  + QB.arrayValue(dict, [ i]).value .english + (QB.func_Chr(  34))]);
   } 
   QB.sub_Close(ff);
}
async function sub_LoadStudyStats(filename/*STRING*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var ff = 0;  /* INTEGER */ var i = 0;  /* LONG */ 
   var sVal = '';  /* STRING */ var wVal = 0;  /* INTEGER */ var mVal = 0;  /* INTEGER */ 
   if (~(await QB.func__FileExists(  filename))  |  dictCount ==   0) {
      return;
   }
   ff = Math.round( QB.func_FreeFile() );
   await QB.sub_Open(filename, QB.INPUT, ff);
   var ___v6928664 = 0; ___l2367710: while (~(QB.func_EOF(  ff))) { if (QB.halted()) { return; }___v6928664++;   if (___v6928664 % 100 == 0) { await QB.autoLimit(); }
      var ___v293531 = new Array( 3); await QB.sub_InputFromFile(ff, ___v293531);    sVal = ___v293531[ 0];    wVal = QB.toInteger(___v293531[ 1]);    mVal = QB.toInteger(___v293531[ 2]); 
      var ___v1198679 = 0; ___l5930740: for ( i=  1; (1 > 0) ? ( i <=  dictCount) : ( i >=  dictCount);  i+=1) { if (QB.halted()) { return; } ___v1198679++;   if (___v1198679 % 100 == 0) { await QB.autoLimit(); }
         if (QB.arrayValue(dict, [ i]).value .spanish ==   sVal) {
            if ( wVal >=  1 &  wVal <=  20) {
               QB.arrayValue(dict, [ i]).value .weight = Math.round(  wVal );
            }
            if ( mVal ==   0 |  mVal ==   1) {
               QB.arrayValue(dict, [ i]).value .missed = Math.round(  mVal );
            }
            break ___l5930740;
         }
      } 
   }
   QB.sub_Close(ff);
}
async function sub_SaveStudyStats(filename/*STRING*/) {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var ff = 0;  /* INTEGER */ var i = 0;  /* LONG */ 
   ff = Math.round( QB.func_FreeFile() );
   await QB.sub_Open(filename, QB.OUTPUT, ff);
   var ___v499794 = 0; ___l731166: for ( i=  1; (1 > 0) ? ( i <=  dictCount) : ( i >=  dictCount);  i+=1) { if (QB.halted()) { return; } ___v499794++;   if (___v499794 % 100 == 0) { await QB.autoLimit(); }
      if (QB.arrayValue(dict, [ i]).value .weight !=   3 | QB.arrayValue(dict, [ i]).value .missed !=   0) {
         await QB.sub_PrintToFile(ff, [  (QB.func_Chr(  34))  + QB.arrayValue(dict, [ i]).value .spanish + (QB.func_Chr(  34))  + ","  + (QB.func__Trim( (QB.func_Str( QB.arrayValue(dict, [ i]).value .weight))))  + ","  + (QB.func__Trim( (QB.func_Str( QB.arrayValue(dict, [ i]).value .missed))))]);
      }
   } 
   QB.sub_Close(ff);
}
async function func_CountMissedWords() {
if (QB.halted()) { return; }; 
var CountMissedWords = null;
/* implicit variables: */ 
   var i = 0;  /* LONG */ var c = 0;  /* LONG */ 
   c = Math.round(  0 );
   var ___v9602898 = 0; ___l2970642: for ( i=  1; (1 > 0) ? ( i <=  dictCount) : ( i >=  dictCount);  i+=1) { if (QB.halted()) { return; } ___v9602898++;   if (___v9602898 % 100 == 0) { await QB.autoLimit(); }
      if (QB.arrayValue(dict, [ i]).value .missed ==   1) {
         c = Math.round(  c +  1 );
      }
   } 
   CountMissedWords = Math.round(  c );
return CountMissedWords;
}
async function sub_ApplySearchFilter() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var i = 0;  /* LONG */ 
   var qLower = '';  /* STRING */ var sLower = '';  /* STRING */ var eLower = '';  /* STRING */ 
   filteredCount = Math.round(  0 );
   totalMatches = Math.round(  0 );
   scrollOffset = Math.round(  0 );
   qLower = (await func_ToSpanishLower( (QB.func__Trim(  searchQuery))));
   var ___v5068431 = 0; ___l9446731: for ( i=  1; (1 > 0) ? ( i <=  dictCount) : ( i >=  dictCount);  i+=1) { if (QB.halted()) { return; } ___v5068431++;   if (___v5068431 % 100 == 0) { await QB.autoLimit(); }
      if ((QB.func_Len(  qLower))  ==   0) {
         totalMatches = Math.round(  totalMatches +  1 );
         if ( filteredCount < MAX_SEARCH_RESULTS) {
            filteredCount = Math.round(  filteredCount +  1 );
            QB.arrayValue(filteredIdx, [ filteredCount]).value = Math.round(  i );
         }
      } else {
         sLower = (await func_ToSpanishLower( QB.arrayValue(dict, [ i]).value .spanish));
         eLower = (await func_ToSpanishLower( QB.arrayValue(dict, [ i]).value .english));
         if ((QB.func_InStr(  sLower,    qLower))  > 0 | (QB.func_InStr(  eLower,    qLower))  > 0) {
            totalMatches = Math.round(  totalMatches +  1 );
            if ( filteredCount < MAX_SEARCH_RESULTS) {
               filteredCount = Math.round(  filteredCount +  1 );
               QB.arrayValue(filteredIdx, [ filteredCount]).value = Math.round(  i );
            }
         }
      }
   } 
   if ( filteredCount > 0) {
      selectedEntry = Math.round( QB.arrayValue(filteredIdx, [ 1]).value );
   } else {
      selectedEntry = Math.round(  0 );
   }
}
async function sub_SetupNewQuizQuestion() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var i = 0;  /* LONG */ var j = 0;  /* INTEGER */ var candidate = 0;  /* LONG */ var duplicate = 0;  /* INTEGER */ 
   var totalWeight = 0;  /* LONG */ var roll = 0;  /* LONG */ var running = 0;  /* LONG */ var mCount = 0;  /* LONG */ 
   statusMsg = "                                        ";
   QB.sub__PrintString( 32 ,   70,   (QB.func_Left(  statusMsg,    84)));
   if ( dictCount < 1) {
      return;
   }
   quizPickedSlot = Math.round(  0 );
   spellInput = "";
   spellShiftOn = Math.round(  0 );
   spellChecked = Math.round(  0 );
   spellWasCorrect = Math.round(  0 );
   spellHintsUsed = Math.round(  0 );
   statusIsError = Math.round(  0 );
   mCount = Math.round( await func_CountMissedWords() );
   if ( missedOnlyMode ==   1 &  mCount ==   0) {
      missedOnlyMode = Math.round(  0 );
   }
   totalWeight = Math.round(  0 );
   var ___v1096603 = 0; ___l9618737: for ( i=  1; (1 > 0) ? ( i <=  dictCount) : ( i >=  dictCount);  i+=1) { if (QB.halted()) { return; } ___v1096603++;   if (___v1096603 % 100 == 0) { await QB.autoLimit(); }
      if ( missedOnlyMode ==   0 | QB.arrayValue(dict, [ i]).value .missed ==   1) {
         if ( i !=   lastQuestionIdx |  dictCount ==   1 | ( missedOnlyMode ==   1 &  mCount ==   1) ) {
            totalWeight = Math.round(  totalWeight + QB.arrayValue(dict, [ i]).value .weight );
         }
      }
   } 
   roll = Math.round( (QB.func_Int( QB.func_Rnd() *  totalWeight))  +  1 );
   running = Math.round(  0 );
   quizQuestionIdx = Math.round(  1 );
   var ___v1895559 = 0; ___l3151653: for ( i=  1; (1 > 0) ? ( i <=  dictCount) : ( i >=  dictCount);  i+=1) { if (QB.halted()) { return; } ___v1895559++;   if (___v1895559 % 100 == 0) { await QB.autoLimit(); }
      if ( missedOnlyMode ==   0 | QB.arrayValue(dict, [ i]).value .missed ==   1) {
         if ( i !=   lastQuestionIdx |  dictCount ==   1 | ( missedOnlyMode ==   1 &  mCount ==   1) ) {
            running = Math.round(  running + QB.arrayValue(dict, [ i]).value .weight );
            if ( roll <=  running) {
               quizQuestionIdx = Math.round(  i );
               break ___l3151653;
            }
         }
      }
   } 
   lastQuestionIdx = Math.round(  quizQuestionIdx );
   if ( dictCount >=  4) {
      quizCorrectSlot = Math.round( (QB.func_Int( QB.func_Rnd() *  4))  +  1 );
      QB.arrayValue(quizChoices, [ quizCorrectSlot]).value = Math.round(  quizQuestionIdx );
      var ___v2994856 = 0; ___l7811670: for ( i=  1; (1 > 0) ? ( i <=  4) : ( i >=  4);  i+=1) { if (QB.halted()) { return; } ___v2994856++;   if (___v2994856 % 100 == 0) { await QB.autoLimit(); }
         if ( i !=   quizCorrectSlot) {
            var ___v3066750 = 0; ___l525742: do { if (QB.halted()) { return; }___v3066750++;   if (___v3066750 % 100 == 0) { await QB.autoLimit(); }
               candidate = Math.round( (QB.func_Int( QB.func_Rnd() *  dictCount))  +  1 );
               duplicate = Math.round(  0 );
               if ( candidate ==   quizQuestionIdx) {
                  duplicate = Math.round(  1 );
               }
               var ___v317799 = 0; ___l6917726: for ( j=  1; (1 > 0) ? ( j <=  i -  1) : ( j >=  i -  1);  j+=1) { if (QB.halted()) { return; } ___v317799++;   if (___v317799 % 100 == 0) { await QB.autoLimit(); }
                  if (QB.arrayValue(quizChoices, [ j]).value  ==   candidate) {
                     duplicate = Math.round(  1 );
                  }
               } 
            } while (( duplicate ==   1))
            QB.arrayValue(quizChoices, [ i]).value = Math.round(  candidate );
         }
      } 
   }
}
async function sub_DrawScreen() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var i = 0;  /* INTEGER */ 
   var btnBg = 0;  /* _UNSIGNED LONG */ var statusBg = 0;  /* _UNSIGNED LONG */ var statusFg = 0;  /* _UNSIGNED LONG */ 
   btnCount = Math.round(  0 );
   QB.sub_Cls(undefined,   (QB.func__RGB32(  22,    26,    34)));
   QB.sub_Line(false,  0 ,   0, false,  735 ,   52,   (QB.func__RGB32(  15,    76,    129)) , 'BF', undefined);
   QB.sub_Color( (QB.func__RGB32(  255,    255,    255)) ,   (QB.func__RGB32(  15,    76,    129)));
   QB.sub__PrintString( 12 ,   18,   "TERMS:"  + (QB.func__Trim( (QB.func_Str(  dictCount)))));
   await sub_RegisterBtn(  125,    10,    115,    28,   "1. DICT" ,   "MODE_DICT" ,   "");
   await sub_RegisterBtn(  240,    10,    145,    28,   "2. QUIZ" ,   "MODE_QUIZ" ,   "");
   await sub_RegisterBtn(  385,    10,    135,    28,   "3. SPELL" ,   "MODE_SPELL" ,   "");
   await sub_RegisterBtn(  520,    10,    115,    28,   "4. + ADD" ,   "MODE_ADD" ,   "");
   await sub_RegisterBtn(  635,    10,    100,    28,   "GITHUB" ,   "GH_CONFIG" ,   "");
   if ( statusIsError ==   1) {
      statusBg = Math.round( (QB.func__RGB32(  145,    35,    35)) );
      statusFg = Math.round( (QB.func__RGB32(  255,    240,    240)) );
   } else {
      statusBg = Math.round( (QB.func__RGB32(  32,    38,    50)) );
      statusFg = Math.round( (QB.func__RGB32(  255,    215,    100)) );
   }
   QB.sub_Line(false,  20 ,   62, false,  725 ,   92,    statusBg, 'BF', undefined);
   QB.sub_Line(false,  20 ,   62, false,  725 ,   92,   (QB.func__RGB32(  80,    92,    112)) , 'B', undefined);
   QB.sub_Color(  statusFg,    statusBg);
   QB.sub__PrintString( 32 ,   70,   (QB.func_Left(  statusMsg,    84)));
   ___v13278: { var ___v7133573 =  appMode; 
      if (___v7133573 ==  1) {___v8268084: { 
      await sub_DrawDictionaryMode();
      } } else if (___v7133573 ==  2) {___v2196902: { 
      await sub_DrawQuizMode();
      } } else if (___v7133573 ==  3) {___v6205736: { 
      await sub_DrawSpellingMode();
      } } else if (___v7133573 ==  4) {___v1168370: { 
      await sub_DrawAddWordMode();
    }  } } 
   var textX = 0;  /* INTEGER */ 
   var ___v781213 = 0; ___l2188060: for ( i=  1; (1 > 0) ? ( i <=  btnCount) : ( i >=  btnCount);  i+=1) { if (QB.halted()) { return; } ___v781213++;   if (___v781213 % 100 == 0) { await QB.autoLimit(); }
      btnBg = Math.round( (await func_GetButtonColor( QB.arrayValue(btns, [ i]).value .action,   QB.arrayValue(btns, [ i]).value .param)) );
      QB.sub_Line(false, QB.arrayValue(btns, [ i]).value .x ,  QB.arrayValue(btns, [ i]).value .y, false, QB.arrayValue(btns, [ i]).value .x + QB.arrayValue(btns, [ i]).value .w -  8 ,  QB.arrayValue(btns, [ i]).value .y + QB.arrayValue(btns, [ i]).value .h,    btnBg, 'BF', undefined);
      QB.sub_Line(false, QB.arrayValue(btns, [ i]).value .x ,  QB.arrayValue(btns, [ i]).value .y, false, QB.arrayValue(btns, [ i]).value .x + QB.arrayValue(btns, [ i]).value .w -  8 ,  QB.arrayValue(btns, [ i]).value .y + QB.arrayValue(btns, [ i]).value .h,   (QB.func__RGB32(  130,    145,    165)) , 'B', undefined);
      QB.sub_Color( (QB.func__RGB32(  255,    255,    255)) ,    btnBg);
      if (QB.arrayValue(btns, [ i]).value .action ==  "QUIZ_CHOICE" ) {
         textX = Math.round( QB.arrayValue(btns, [ i]).value .x +  10 );
      } else {
         textX = Math.round( QB.arrayValue(btns, [ i]).value .x +  QB.func_Fix(QB.func_Cint((QB.arrayValue(btns, [ i]).value .w -  8 - (QB.func_Len( QB.arrayValue(btns, [ i]).value .label))  *  8)  ) / QB.func_Cint(   2)) );
      }
      QB.sub__PrintString( textX ,  QB.arrayValue(btns, [ i]).value .y +  QB.func_Fix(QB.func_Cint((QB.arrayValue(btns, [ i]).value .h -  16)  ) / QB.func_Cint(   2)),   (QB.func_Left( QB.arrayValue(btns, [ i]).value .label,    QB.func_Fix(QB.func_Cint((QB.arrayValue(btns, [ i]).value .w -  12)  ) / QB.func_Cint(   8)))));
   } 
}
async function sub_DrawDictionaryMode() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var acc = QB.initArray([{l: 1,u: 9}], '');  /* STRING */ 
   var col = 0;  /* INTEGER */ var r = 0;  /* INTEGER */ var idx = 0;  /* LONG */ var rowY = 0;  /* INTEGER */ 
   var rowBg = 0;  /* _UNSIGNED LONG */ 
   QB.sub_Color( (QB.func__RGB32(  190,    215,    240)) ,   (QB.func__RGB32(  22,    26,    34)));
   QB.sub__PrintString( 20 ,   104,   "[Tap accents below to filter Spanish/English entries]");
   QB.sub_Line(false,  20 ,   124, false,  410 ,   160,   (QB.func__RGB32(  38,    44,    56)) , 'BF', undefined);
   QB.sub_Line(false,  20 ,   124, false,  410 ,   160,   (QB.func__RGB32(  80,    200,    120)) , 'B', undefined);
   QB.sub_Color( (QB.func__RGB32(  255,    255,    255)) ,   (QB.func__RGB32(  38,    44,    56)));
   QB.sub__PrintString( 25 ,   135,    searchQuery + "_");
   await sub_RegisterBtn(  430,    124,    95,    36,   "BKSP" ,   "BKSP_SEARCH" ,   "");
   await sub_RegisterBtn(  530,    124,    95,    36,   "CLEAR" ,   "CLEAR_SEARCH" ,   "");
   QB.arrayValue(acc, [ 1]).value = "á";
   QB.arrayValue(acc, [ 2]).value = "é";
   QB.arrayValue(acc, [ 3]).value = "í";
   QB.arrayValue(acc, [ 4]).value = "ó";
   QB.arrayValue(acc, [ 5]).value = "ú";
   QB.arrayValue(acc, [ 6]).value = "ü";
   QB.arrayValue(acc, [ 7]).value = "ñ";
   QB.arrayValue(acc, [ 8]).value = "¿";
   QB.arrayValue(acc, [ 9]).value = "¡";
   var ___v2123458 = 0; ___l1920088: for ( col=  1; (1 > 0) ? ( col <=  9) : ( col >=  9);  col+=1) { if (QB.halted()) { return; } ___v2123458++;   if (___v2123458 % 100 == 0) { await QB.autoLimit(); }
      await sub_RegisterBtn(  20 + ( col -  1)  *  56,    168,    48,    32,   QB.arrayValue(acc, [ col]).value ,   "ADD_CHAR" ,   QB.arrayValue(acc, [ col]).value);
   } 
   QB.sub_Color( (QB.func__RGB32(  160,    180,    205)) ,   (QB.func__RGB32(  22,    26,    34)));
   QB.sub__PrintString( 440 ,   104,   "Matches:"  + (QB.func_Str(  totalMatches))  + "/"  + (QB.func_Str(  dictCount)));
   await sub_RegisterBtn(  635,    124,    95,    32,   "UP" ,   "SCROLL_UP" ,   "");
   await sub_RegisterBtn(  635,    168,    95,    32,   "DOWN" ,   "SCROLL_DOWN" ,   "");
   QB.sub_Line(false,  20 ,   210, false,  725 ,   404,   (QB.func__RGB32(  30,    35,    45)) , 'BF', undefined);
   QB.sub_Line(false,  20 ,   210, false,  725 ,   404,   (QB.func__RGB32(  80,    95,    115)) , 'B', undefined);
   var ___v2643608 = 0; ___l7528362: for ( r=  1; (1 > 0) ? ( r <=  LIST_ROWS) : ( r >=  LIST_ROWS);  r+=1) { if (QB.halted()) { return; } ___v2643608++;   if (___v2643608 % 100 == 0) { await QB.autoLimit(); }
      if ( scrollOffset +  r <=  filteredCount) {
         idx = Math.round( QB.arrayValue(filteredIdx, [ scrollOffset +  r]).value );
         rowY = Math.round(  211 + ( r -  1)  *  32 );
         if ( idx ==   selectedEntry) {
            rowBg = Math.round( (QB.func__RGB32(  45,    95,    150)) );
         } else if ( r %  2 ==   0) {
            rowBg = Math.round( (QB.func__RGB32(  35,    41,    53)) );
         } else {
            rowBg = Math.round( (QB.func__RGB32(  30,    35,    45)) );
         }
         QB.sub_Line(false,  21 ,   rowY, false,  724 ,   rowY +  30,    rowBg, 'BF', undefined);
         QB.sub_Color( (QB.func__RGB32(  255,    230,    140)) ,    rowBg);
         QB.sub__PrintString( 26 ,   rowY +  8,   (QB.func_Left( QB.arrayValue(dict, [ idx]).value .spanish,    32)));
         QB.sub_Color( (QB.func__RGB32(  235,    240,    248)) ,    rowBg);
         QB.sub__PrintString( 300 ,   rowY +  8,   (QB.func_Left( QB.arrayValue(dict, [ idx]).value .english,    40)));
         if (QB.arrayValue(dict, [ idx]).value .missed ==   1) {
            QB.sub_Color( (QB.func__RGB32(  255,    120,    120)) ,    rowBg);
            QB.sub__PrintString( 635 ,   rowY +  8,   "[MISSED]");
         } else if (QB.arrayValue(dict, [ idx]).value .weight ==   1) {
            QB.sub_Color( (QB.func__RGB32(  120,    230,    150)) ,    rowBg);
            QB.sub__PrintString( 625 ,   rowY +  8,   "[MASTERED]");
         }
      }
   } 
   QB.sub_Line(false,  20 ,   418, false,  725 ,   535,   (QB.func__RGB32(  28,    34,    44)) , 'BF', undefined);
   QB.sub_Line(false,  20 ,   418, false,  725 ,   535,   (QB.func__RGB32(  80,    140,    200)) , 'B', undefined);
   QB.sub_Color( (QB.func__RGB32(  150,    210,    255)) ,   (QB.func__RGB32(  28,    34,    44)));
   QB.sub__PrintString( 28 ,   430,   "SELECTED ENTRY DETAILS:");
   if ( selectedEntry >=  1 &  selectedEntry <=  dictCount) {
      QB.sub_Color( (QB.func__RGB32(  255,    225,    120)) ,   (QB.func__RGB32(  28,    34,    44)));
      QB.sub__PrintString( 28 ,   458,   "Spanish: "  + (QB.func_Left( QB.arrayValue(dict, [ selectedEntry]).value .spanish,    74)));
      QB.sub_Color( (QB.func__RGB32(  230,    245,    235)) ,   (QB.func__RGB32(  28,    34,    44)));
      QB.sub__PrintString( 28 ,   484,   "English: "  + (QB.func_Left( QB.arrayValue(dict, [ selectedEntry]).value .english,    74)));
      QB.sub_Color( (QB.func__RGB32(  165,    185,    210)) ,   (QB.func__RGB32(  28,    34,    44)));
      QB.sub__PrintString( 28 ,   510,   "Study Priority Weight:"  + (QB.func_Str( QB.arrayValue(dict, [ selectedEntry]).value .weight)));
   }
}
async function sub_DrawQuizMode() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var i = 0;  /* INTEGER */ var slotY = 0;  /* INTEGER */ var mCount = 0;  /* LONG */ var choiceIdx = 0;  /* LONG */ 
   var promptHeader = '';  /* STRING */ var promptWord = '';  /* STRING */ var choiceText = '';  /* STRING */ var poolLabel = '';  /* STRING */ 
   mCount = Math.round( await func_CountMissedWords() );
   QB.sub_Line(false,  20 ,   108, false,  725 ,   158,   (QB.func__RGB32(  32,    38,    50)) , 'BF', undefined);
   QB.sub_Line(false,  20 ,   108, false,  725 ,   158,   (QB.func__RGB32(  75,    90,    110)) , 'B', undefined);
   QB.sub_Color( (QB.func__RGB32(  130,    230,    160)) ,   (QB.func__RGB32(  32,    38,    50)));
   QB.sub__PrintString( 25 ,   125,   "SCORE:"  + (QB.func_Str(  quizScore))  + "/"  + (QB.func_Str(  quizTotal)));
   if ( missedOnlyMode ==   1) {
      poolLabel = "POOL: MISSED ("  + (QB.func__Trim( (QB.func_Str(  mCount))))  + ")";
   } else {
      poolLabel = "POOL: ALL (Missed:"  + (QB.func__Trim( (QB.func_Str(  mCount))))  + ")";
   }
   await sub_RegisterBtn(  150,    116,    220,    34,    poolLabel,   "TOGGLE_POOL" ,   "");
   if ( quizDirection ==   1) {
      await sub_RegisterBtn(  375,    116,    215,    34,   "DIR: SPAN -> ENG" ,   "TOGGLE_DIR" ,   "");
      promptHeader = "Translate this Spanish word or phrase into English:";
      promptWord = QB.arrayValue(dict, [ quizQuestionIdx]).value .spanish;
   } else {
      await sub_RegisterBtn(  375,    116,    215,    34,   "DIR: ENG -> SPAN" ,   "TOGGLE_DIR" ,   "");
      promptHeader = "Translate this English definition into Spanish:";
      promptWord = QB.arrayValue(dict, [ quizQuestionIdx]).value .english;
   }
   await sub_RegisterBtn(  595,    116,    130,    34,   "RESET STATS" ,   "RESET_STATS" ,   "");
   QB.sub_Line(false,  20 ,   174, false,  725 ,   290,   (QB.func__RGB32(  34,    42,    56)) , 'BF', undefined);
   QB.sub_Line(false,  20 ,   174, false,  725 ,   290,   (QB.func__RGB32(  95,    150,    210)) , 'B', undefined);
   QB.sub_Color( (QB.func__RGB32(  170,    205,    240)) ,   (QB.func__RGB32(  34,    42,    56)));
   QB.sub__PrintString( 25 ,   192,    promptHeader);
   QB.sub_Color( (QB.func__RGB32(  255,    235,    130)) ,   (QB.func__RGB32(  34,    42,    56)));
   QB.sub__PrintString( 25 ,   228,   (QB.func_Left(  promptWord,    84)));
   var ___v8284426 = 0; ___l5183001: for ( i=  1; (1 > 0) ? ( i <=  4) : ( i >=  4);  i+=1) { if (QB.halted()) { return; } ___v8284426++;   if (___v8284426 % 100 == 0) { await QB.autoLimit(); }
      slotY = Math.round(  310 + ( i -  1)  *  40 );
      choiceIdx = Math.round( QB.arrayValue(quizChoices, [ i]).value );
      if ( quizDirection ==   1) {
         choiceText = (QB.func_Chr(  64 +  i))  + ")  "  + QB.arrayValue(dict, [ choiceIdx]).value .english;
      } else {
         choiceText = (QB.func_Chr(  64 +  i))  + ")  "  + QB.arrayValue(dict, [ choiceIdx]).value .spanish;
      }
      await sub_RegisterBtn(  20,    slotY,    713,    22,    choiceText,   "QUIZ_CHOICE" ,   (QB.func__Trim( (QB.func_Str(  i)))));
   } 
   if ( quizPickedSlot > 0) {
      await sub_RegisterBtn(  220,    632,    300,    56,   "NEXT QUESTION ->" ,   "NEXT_Q" ,   "");
   }
}
async function sub_DrawSpellingMode() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var mCount = 0;  /* LONG */ 
   var poolLabel = '';  /* STRING */ var submitLabel = '';  /* STRING */ var hintLabel = '';  /* STRING */ 
   var boxBorder = 0;  /* _UNSIGNED LONG */ var boxBg = 0;  /* _UNSIGNED LONG */ 
   mCount = Math.round( await func_CountMissedWords() );
   QB.sub_Line(false,  20 ,   106, false,  725 ,   152,   (QB.func__RGB32(  32,    38,    50)) , 'BF', undefined);
   QB.sub_Line(false,  20 ,   106, false,  725 ,   152,   (QB.func__RGB32(  75,    90,    110)) , 'B', undefined);
   QB.sub_Color( (QB.func__RGB32(  130,    230,    160)) ,   (QB.func__RGB32(  32,    38,    50)));
   QB.sub__PrintString( 25 ,   121,   "SCORE:"  + (QB.func_Str(  quizScore))  + "/"  + (QB.func_Str(  quizTotal)));
   if ( missedOnlyMode ==   1) {
      poolLabel = "POOL: MISSED ("  + (QB.func__Trim( (QB.func_Str(  mCount))))  + ")";
   } else {
      poolLabel = "POOL: ALL (Missed:"  + (QB.func__Trim( (QB.func_Str(  mCount))))  + ")";
   }
   await sub_RegisterBtn(  155,    113,    225,    32,    poolLabel,   "TOGGLE_POOL" ,   "");
   QB.sub_Color( (QB.func__RGB32(  170,    205,    240)) ,   (QB.func__RGB32(  32,    38,    50)));
   QB.sub__PrintString( 400 ,   121,   "ENGLISH -> SPANISH");
   await sub_RegisterBtn(  595,    113,    128,    32,   "RESET STATS" ,   "RESET_STATS" ,   "");
   QB.sub_Line(false,  20 ,   164, false,  725 ,   246,   (QB.func__RGB32(  34,    42,    56)) , 'BF', undefined);
   QB.sub_Line(false,  20 ,   164, false,  725 ,   246,   (QB.func__RGB32(  95,    150,    210)) , 'B', undefined);
   QB.sub_Color( (QB.func__RGB32(  170,    205,    240)) ,   (QB.func__RGB32(  34,    42,    56)));
   QB.sub__PrintString( 25 ,   176,   "Spell the Spanish word or phrase for:");
   QB.sub_Color( (QB.func__RGB32(  255,    235,    130)) ,   (QB.func__RGB32(  34,    42,    56)));
   QB.sub__PrintString( 25 ,   206,   (QB.func_Left( QB.arrayValue(dict, [ quizQuestionIdx]).value .english,    84)));
   if ( spellChecked ==   0) {
      boxBg = Math.round( (QB.func__RGB32(  38,    44,    56)) );
      boxBorder = Math.round( (QB.func__RGB32(  80,    200,    120)) );
   } else if ( spellWasCorrect ==   1) {
      boxBg = Math.round( (QB.func__RGB32(  26,    78,    48)) );
      boxBorder = Math.round( (QB.func__RGB32(  80,    220,    120)) );
   } else {
      boxBg = Math.round( (QB.func__RGB32(  92,    34,    34)) );
      boxBorder = Math.round( (QB.func__RGB32(  235,    95,    95)) );
   }
   QB.sub_Line(false,  20 ,   258, false,  725 ,   342,    boxBg, 'BF', undefined);
   QB.sub_Line(false,  20 ,   258, false,  725 ,   342,    boxBorder, 'B', undefined);
   QB.sub_Color( (QB.func__RGB32(  200,    220,    240)) ,    boxBg);
   QB.sub__PrintString( 28 ,   268,   "Your Spanish Spelling:");
   QB.sub_Color( (QB.func__RGB32(  255,    255,    255)) ,    boxBg);
   if ( spellChecked ==   0) {
      QB.sub__PrintString( 28 ,   294,    spellInput + "_");
   } else {
      QB.sub__PrintString( 28 ,   294,    spellInput);
      if ( spellWasCorrect ==   0) {
         QB.sub_Color( (QB.func__RGB32(  140,    255,    160)) ,    boxBg);
         QB.sub__PrintString( 28 ,   318,   "Correct Answer: "  + (QB.func_Left( QB.arrayValue(dict, [ quizQuestionIdx]).value .spanish,    68)));
      }
   }
   await sub_DrawVirtualKeyboard(  0);
   await sub_RegisterBtn(  20,    594,    275,    40,   "SPACE" ,   "VK_SPACE" ,   "");
   if ( spellHintsUsed > 0) {
      hintLabel = "HINT ("  + (QB.func__Trim( (QB.func_Str(  spellHintsUsed))))  + ")";
   } else {
      hintLabel = "HINT";
   }
   await sub_RegisterBtn(  310,    594,    125,    40,    hintLabel,   "VK_HINT" ,   "");
   if ( spellChecked ==   0) {
      submitLabel = "CHECK ANSWER";
   } else {
      submitLabel = "NEXT WORD ->";
   }
   await sub_RegisterBtn(  450,    594,    275,    40,    submitLabel,   "VK_SUBMIT" ,   "");
}
async function sub_DrawAddWordMode() {
if (QB.halted()) { return; }; 
/* implicit variables: */ 
   var b1 = 0;  /* _UNSIGNED LONG */ var b2 = 0;  /* _UNSIGNED LONG */ 
   if ( addActiveField ==   1) {
      b1 = Math.round( (QB.func__RGB32(  80,    200,    120)) );
   } else {
      b1 = Math.round( (QB.func__RGB32(  90,    100,    115)) );
   }
   if ( addActiveField ==   2) {
      b2 = Math.round( (QB.func__RGB32(  80,    200,    120)) );
   } else {
      b2 = Math.round( (QB.func__RGB32(  90,    100,    115)) );
   }
   QB.sub_Color( (QB.func__RGB32(  200,    220,    240)) ,   (QB.func__RGB32(  22,    26,    34)));
   QB.sub__PrintString( 25 ,   108,   "1. Spanish Word or Phrase (Tap box to focus):");
   QB.sub_Line(false,  20 ,   130, false,  725 ,   176,   (QB.func__RGB32(  38,    44,    56)) , 'BF', undefined);
   QB.sub_Line(false,  20 ,   130, false,  725 ,   176,    b1, 'B', undefined);
   QB.sub_Color( (QB.func__RGB32(  255,    255,    255)) ,   (QB.func__RGB32(  38,    44,    56)));
   if ( addActiveField ==   1) {
      QB.sub__PrintString( 32 ,   145,    addSpanish + "_");
   } else {
      QB.sub__PrintString( 32 ,   145,    addSpanish);
   }
   QB.sub_Color( (QB.func__RGB32(  200,    220,    240)) ,   (QB.func__RGB32(  22,    26,    34)));
   QB.sub__PrintString( 25 ,   184,   "2. English Definition (Tap box to focus):");
   QB.sub_Line(false,  20 ,   205, false,  725 ,   251,   (QB.func__RGB32(  38,    44,    56)) , 'BF', undefined);
   QB.sub_Line(false,  20 ,   205, false,  725 ,   251,    b2, 'B', undefined);
   QB.sub_Color( (QB.func__RGB32(  255,    255,    255)) ,   (QB.func__RGB32(  38,    44,    56)));
   if ( addActiveField ==   2) {
      QB.sub__PrintString( 32 ,   220,    addEnglish + "_");
   } else {
      QB.sub__PrintString( 32 ,   220,    addEnglish);
   }
   await sub_DrawVirtualKeyboard(  1);
   await sub_RegisterBtn(  20,    594,    275,    40,   "SPACE" ,   "VK_SPACE" ,   "");
   await sub_RegisterBtn(  375,    594,    355,    40,   "SAVE & SYNC TO GITHUB" ,   "SAVE_NEW_WORD" ,   "");
}
async function sub_DrawVirtualKeyboard(includeSwitch/*INTEGER*/) {
if (QB.halted()) { return; }; includeSwitch = Math.round(includeSwitch); 
/* implicit variables: */ 
   var col = 0;  /* INTEGER */ var keyLbl = '';  /* STRING */ 
   var r1 = QB.initArray([{l: 1,u: 11}], '');  /* STRING */ var r2 = QB.initArray([{l: 1,u: 10}], '');  /* STRING */ var r3 = QB.initArray([{l: 1,u: 10}], '');  /* STRING */ var r4 = QB.initArray([{l: 1,u: 9}], '');  /* STRING */ 
   QB.arrayValue(r1, [ 1]).value = "á";
   QB.arrayValue(r1, [ 2]).value = "é";
   QB.arrayValue(r1, [ 3]).value = "í";
   QB.arrayValue(r1, [ 4]).value = "ó";
   QB.arrayValue(r1, [ 5]).value = "ú";
   QB.arrayValue(r1, [ 6]).value = "ü";
   QB.arrayValue(r1, [ 7]).value = "ñ";
   QB.arrayValue(r1, [ 8]).value = "¿";
   QB.arrayValue(r1, [ 9]).value = "¡";
   QB.arrayValue(r1, [ 10]).value = "-";
   QB.arrayValue(r1, [ 11]).value = "'";
   var ___v2687041 = 0; ___l3696339: for ( col=  1; (1 > 0) ? ( col <=  11) : ( col >=  11);  col+=1) { if (QB.halted()) { return; } ___v2687041++;   if (___v2687041 % 100 == 0) { await QB.autoLimit(); }
      keyLbl = QB.arrayValue(r1, [ col]).value;
      if ( spellShiftOn ==   1) {
         keyLbl = (await func_ToSpanishUpper(  keyLbl));
      }
      await sub_RegisterBtn(  20 + ( col -  1)  *  58,    358,    50,    40,    keyLbl,   "VK_CHAR" ,   QB.arrayValue(r1, [ col]).value);
   } 
   QB.arrayValue(r2, [ 1]).value = "q";
   QB.arrayValue(r2, [ 2]).value = "w";
   QB.arrayValue(r2, [ 3]).value = "e";
   QB.arrayValue(r2, [ 4]).value = "r";
   QB.arrayValue(r2, [ 5]).value = "t";
   QB.arrayValue(r2, [ 6]).value = "y";
   QB.arrayValue(r2, [ 7]).value = "u";
   QB.arrayValue(r2, [ 8]).value = "i";
   QB.arrayValue(r2, [ 9]).value = "o";
   QB.arrayValue(r2, [ 10]).value = "p";
   var ___v27859 = 0; ___l1910613: for ( col=  1; (1 > 0) ? ( col <=  10) : ( col >=  10);  col+=1) { if (QB.halted()) { return; } ___v27859++;   if (___v27859 % 100 == 0) { await QB.autoLimit(); }
      keyLbl = QB.arrayValue(r2, [ col]).value;
      if ( spellShiftOn ==   1) {
         keyLbl = (await func_ToSpanishUpper(  keyLbl));
      }
      await sub_RegisterBtn(  20 + ( col -  1)  *  58,    416,    50,    40,    keyLbl,   "VK_CHAR" ,   QB.arrayValue(r2, [ col]).value);
   } 
   await sub_RegisterBtn(  600,    416,    130,    40,   "BKSP" ,   "VK_BKSP" ,   "");
   QB.arrayValue(r3, [ 1]).value = "a";
   QB.arrayValue(r3, [ 2]).value = "s";
   QB.arrayValue(r3, [ 3]).value = "d";
   QB.arrayValue(r3, [ 4]).value = "f";
   QB.arrayValue(r3, [ 5]).value = "g";
   QB.arrayValue(r3, [ 6]).value = "h";
   QB.arrayValue(r3, [ 7]).value = "j";
   QB.arrayValue(r3, [ 8]).value = "k";
   QB.arrayValue(r3, [ 9]).value = "l";
   QB.arrayValue(r3, [ 10]).value = "ñ";
   var ___v550793 = 0; ___l5187230: for ( col=  1; (1 > 0) ? ( col <=  10) : ( col >=  10);  col+=1) { if (QB.halted()) { return; } ___v550793++;   if (___v550793 % 100 == 0) { await QB.autoLimit(); }
      keyLbl = QB.arrayValue(r3, [ col]).value;
      if ( spellShiftOn ==   1) {
         keyLbl = (await func_ToSpanishUpper(  keyLbl));
      }
      await sub_RegisterBtn(  20 + ( col -  1)  *  58,    474,    50,    40,    keyLbl,   "VK_CHAR" ,   QB.arrayValue(r3, [ col]).value);
   } 
   if ( includeSwitch ==   1) {
      await sub_RegisterBtn(  600,    474,    130,    40,   "NEXT FIELD" ,   "VK_SWITCH" ,   "");
   } else {
      await sub_RegisterBtn(  600,    474,    85,    40,   "CLEAR" ,   "VK_CLEAR" ,   "");
   }
   await sub_RegisterBtn(  20,    532,    110,    40,   "SHIFT" ,   "VK_SHIFT" ,   "");
   QB.arrayValue(r4, [ 1]).value = "z";
   QB.arrayValue(r4, [ 2]).value = "x";
   QB.arrayValue(r4, [ 3]).value = "c";
   QB.arrayValue(r4, [ 4]).value = "v";
   QB.arrayValue(r4, [ 5]).value = "b";
   QB.arrayValue(r4, [ 6]).value = "n";
   QB.arrayValue(r4, [ 7]).value = "m";
   QB.arrayValue(r4, [ 8]).value = ",";
   QB.arrayValue(r4, [ 9]).value = ".";
   var ___v357299 = 0; ___l3810077: for ( col=  1; (1 > 0) ? ( col <=  9) : ( col >=  9);  col+=1) { if (QB.halted()) { return; } ___v357299++;   if (___v357299 % 100 == 0) { await QB.autoLimit(); }
      keyLbl = QB.arrayValue(r4, [ col]).value;
      if ( spellShiftOn ==   1) {
         keyLbl = (await func_ToSpanishUpper(  keyLbl));
      }
      await sub_RegisterBtn(  136 + ( col -  1)  *  58,    532,    50,    40,    keyLbl,   "VK_CHAR" ,   QB.arrayValue(r4, [ col]).value);
   } 
   await sub_RegisterBtn(  650,    532,    80,    40,   "CLEAR" ,   "VK_CLEAR" ,   "");
}
async function sub_RegisterBtn(x/*INTEGER*/,y/*INTEGER*/,w/*INTEGER*/,h/*INTEGER*/,lbl/*STRING*/,act/*STRING*/,prm/*STRING*/) {
if (QB.halted()) { return; }; x = Math.round(x); y = Math.round(y); w = Math.round(w); h = Math.round(h); 
/* implicit variables: */ 
   btnCount = Math.round(  btnCount +  1 );
   QB.arrayValue(btns, [ btnCount]).value .x = Math.round(  x );
   QB.arrayValue(btns, [ btnCount]).value .y = Math.round(  y );
   QB.arrayValue(btns, [ btnCount]).value .w = Math.round(  w );
   QB.arrayValue(btns, [ btnCount]).value .h = Math.round(  h );
   QB.arrayValue(btns, [ btnCount]).value .label =  lbl;
   QB.arrayValue(btns, [ btnCount]).value .action =  act;
   QB.arrayValue(btns, [ btnCount]).value .param =  prm;
}
async function func_GetButtonColor(act/*STRING*/,param/*STRING*/) {
if (QB.halted()) { return; }; 
var GetButtonColor = null;
/* implicit variables: */ 
   var slot = 0;  /* INTEGER */ 
   ___v9516727: { var ___v8615415 =  act; 
      if (___v8615415 == "MODE_DICT") {___v1660812: { 
      if ( appMode ==   1) {
         GetButtonColor = Math.round( (QB.func__RGB32(  34,    139,    74)) );
      } else {
         GetButtonColor = Math.round( (QB.func__RGB32(  52,    62,    78)) );
      }
      } } else if (___v8615415 == "MODE_QUIZ") {___v5059488: { 
      if ( appMode ==   2) {
         GetButtonColor = Math.round( (QB.func__RGB32(  34,    139,    74)) );
      } else {
         GetButtonColor = Math.round( (QB.func__RGB32(  52,    62,    78)) );
      }
      } } else if (___v8615415 == "MODE_SPELL") {___v2245664: { 
      if ( appMode ==   3) {
         GetButtonColor = Math.round( (QB.func__RGB32(  34,    139,    74)) );
      } else {
         GetButtonColor = Math.round( (QB.func__RGB32(  52,    62,    78)) );
      }
      } } else if (___v8615415 == "MODE_ADD") {___v7915529: { 
      if ( appMode ==   4) {
         GetButtonColor = Math.round( (QB.func__RGB32(  34,    139,    74)) );
      } else {
         GetButtonColor = Math.round( (QB.func__RGB32(  52,    62,    78)) );
      }
      } } else if (___v8615415 == "GH_CONFIG") {___v1095753: { 
      GetButtonColor = Math.round( (QB.func__RGB32(  95,    65,    155)) );
      } } else if (___v8615415 == "TOGGLE_POOL") {___v5360622: { 
      if ( missedOnlyMode ==   1) {
         GetButtonColor = Math.round( (QB.func__RGB32(  195,    105,    25)) );
      } else {
         GetButtonColor = Math.round( (QB.func__RGB32(  45,    105,    165)) );
      }
      } } else if (___v8615415 == "TOGGLE_DIR"  || ___v8615415 ==   "VK_SWITCH") {___v8024389: { 
      GetButtonColor = Math.round( (QB.func__RGB32(  45,    105,    165)) );
      } } else if (___v8615415 == "BKSP_SEARCH"  || ___v8615415 ==   "CLEAR_SEARCH"  || ___v8615415 ==   "RESET_STATS"  || ___v8615415 ==   "VK_BKSP"  || ___v8615415 ==   "VK_CLEAR") {___v3032967: { 
      GetButtonColor = Math.round( (QB.func__RGB32(  150,    55,    55)) );
      } } else if (___v8615415 == "VK_HINT") {___v882600: { 
      GetButtonColor = Math.round( (QB.func__RGB32(  175,    115,    25)) );
      } } else if (___v8615415 == "VK_SHIFT") {___v3082602: { 
      if ( spellShiftOn ==   1) {
         GetButtonColor = Math.round( (QB.func__RGB32(  215,    140,    25)) );
      } else {
         GetButtonColor = Math.round( (QB.func__RGB32(  60,    70,    88)) );
      }
      } } else if (___v8615415 == "VK_SUBMIT"  || ___v8615415 ==   "NEXT_Q"  || ___v8615415 ==   "SAVE_NEW_WORD") {___v6110892: { 
      GetButtonColor = Math.round( (QB.func__RGB32(  34,    139,    74)) );
      } } else if (___v8615415 == "QUIZ_CHOICE") {___v7516135: { 
      slot = Math.round( (QB.func_Val(  param)) );
      if ( quizPickedSlot ==   0) {
         GetButtonColor = Math.round( (QB.func__RGB32(  52,    60,    74)) );
      } else if ( slot ==   quizCorrectSlot) {
         GetButtonColor = Math.round( (QB.func__RGB32(  34,    145,    74)) );
      } else if ( slot ==   quizPickedSlot) {
         GetButtonColor = Math.round( (QB.func__RGB32(  165,    48,    48)) );
      } else {
         GetButtonColor = Math.round( (QB.func__RGB32(  42,    48,    60)) );
      }
      } } else { ___v3705068: { 
      GetButtonColor = Math.round( (QB.func__RGB32(  55,    65,    82)) );
    }  } } 
return GetButtonColor;
}
async function func_ToSpanishUpper(ch/*STRING*/) {
if (QB.halted()) { return; }; 
var ToSpanishUpper = null;
/* implicit variables: */ 
   ___v1908614: { var ___v8299279 =  ch; 
      if (___v8299279 == "á") {___v8279706: { 
      ToSpanishUpper = "Á";
      } } else if (___v8299279 == "é") {___v9444140: { 
      ToSpanishUpper = "É";
      } } else if (___v8299279 == "í") {___v9492710: { 
      ToSpanishUpper = "Í";
      } } else if (___v8299279 == "ó") {___v5596389: { 
      ToSpanishUpper = "Ó";
      } } else if (___v8299279 == "ú") {___v7912182: { 
      ToSpanishUpper = "Ú";
      } } else if (___v8299279 == "ü") {___v959311: { 
      ToSpanishUpper = "Ü";
      } } else if (___v8299279 == "ñ") {___v6209402: { 
      ToSpanishUpper = "Ñ";
      } } else { ___v4159691: { 
      ToSpanishUpper = (QB.func_UCase(  ch));
    }  } } 
return ToSpanishUpper;
}
async function func_ToSpanishLower(txt/*STRING*/) {
if (QB.halted()) { return; }; 
var ToSpanishLower = null;
/* implicit variables: */ 
   var i = 0;  /* INTEGER */ var c = '';  /* STRING */ var outStr = '';  /* STRING */ 
   outStr = "";
   var ___v2369846 = 0; ___l8582140: for ( i=  1; (1 > 0) ? ( i <= (QB.func_Len(  txt))) : ( i >= (QB.func_Len(  txt)));  i+=1) { if (QB.halted()) { return; } ___v2369846++;   if (___v2369846 % 100 == 0) { await QB.autoLimit(); }
      c = (QB.func_Mid(  txt,    i,    1));
      ___v5921883: { var ___v4216568 =  c; 
         if (___v4216568 == "Á") {___v8444489: { 
         outStr =  outStr + "á";
         } } else if (___v4216568 == "É") {___v9836021: { 
         outStr =  outStr + "é";
         } } else if (___v4216568 == "Í") {___v3158374: { 
         outStr =  outStr + "í";
         } } else if (___v4216568 == "Ó") {___v7575471: { 
         outStr =  outStr + "ó";
         } } else if (___v4216568 == "Ú") {___v546714: { 
         outStr =  outStr + "ú";
         } } else if (___v4216568 == "Ü") {___v4840382: { 
         outStr =  outStr + "ü";
         } } else if (___v4216568 == "Ñ") {___v6712186: { 
         outStr =  outStr + "ñ";
         } } else { ___v3713350: { 
         outStr =  outStr + (QB.func_LCase(  c));
       }  } } 
   } 
   ToSpanishLower =  outStr;
return ToSpanishLower;
}
async function func_StripAccentsLower(txt/*STRING*/) {
if (QB.halted()) { return; }; 
var StripAccentsLower = null;
/* implicit variables: */ 
   var i = 0;  /* INTEGER */ var c = '';  /* STRING */ var outStr = '';  /* STRING */ 
   outStr = "";
   var ___v9968987 = 0; ___l4235128: for ( i=  1; (1 > 0) ? ( i <= (QB.func_Len(  txt))) : ( i >= (QB.func_Len(  txt)));  i+=1) { if (QB.halted()) { return; } ___v9968987++;   if (___v9968987 % 100 == 0) { await QB.autoLimit(); }
      c = (QB.func_Mid(  txt,    i,    1));
      ___v8860056: { var ___v5244827 =  c; 
         if (___v5244827 == "á"  || ___v5244827 ==   "Á") {___v9061123: { 
         outStr =  outStr + "a";
         } } else if (___v5244827 == "é"  || ___v5244827 ==   "É") {___v7192662: { 
         outStr =  outStr + "e";
         } } else if (___v5244827 == "í"  || ___v5244827 ==   "Í") {___v968821: { 
         outStr =  outStr + "i";
         } } else if (___v5244827 == "ó"  || ___v5244827 ==   "Ó") {___v2003016: { 
         outStr =  outStr + "o";
         } } else if (___v5244827 == "ú"  || ___v5244827 ==   "Ú"  || ___v5244827 ==   "ü"  || ___v5244827 ==   "Ü") {___v1187419: { 
         outStr =  outStr + "u";
         } } else if (___v5244827 == "ñ"  || ___v5244827 ==   "Ñ") {___v8648248: { 
         outStr =  outStr + "n";
         } } else if (___v5244827 == "¿"  || ___v5244827 ==   "¡"  || ___v5244827 ==   "?"  || ___v5244827 ==   "!") {___v5598645: { 
         } } else { ___v3623797: { 
         outStr =  outStr + (QB.func_LCase(  c));
       }  } } 
   } 
   StripAccentsLower =  outStr;
return StripAccentsLower;
}
async function func_Utf8ToCp437(s/*STRING*/) {
if (QB.halted()) { return; }; 
var Utf8ToCp437 = null;
/* implicit variables: */ 
   Utf8ToCp437 =  s;
   return Utf8ToCp437;
   var outStr = '';  /* STRING */ var i = 0;  /* LONG */ var b1 = 0;  /* INTEGER */ var b2 = 0;  /* INTEGER */ 
   outStr = "";
   i = Math.round(  1 );
   var ___v9919851 = 0; ___l2294313: while ( i <= (QB.func_Len(  s))) { if (QB.halted()) { return; }___v9919851++;   if (___v9919851 % 100 == 0) { await QB.autoLimit(); }
      b1 = Math.round( (QB.func_Asc( (QB.func_Mid(  s,    i,    1)))) );
      if ( b1 ==   195 &  i <(QB.func_Len(  s)) ) {
         b2 = Math.round( (QB.func_Asc( (QB.func_Mid(  s,    i +  1,    1)))) );
         ___v5229358: { var ___v506980 =  b2; 
            if (___v506980 ==  161) {___v985931: { 
            outStr =  outStr + (QB.func_Chr(  160));
            } } else if (___v506980 ==  169) {___v5820094: { 
            outStr =  outStr + (QB.func_Chr(  130));
            } } else if (___v506980 ==  173) {___v9380960: { 
            outStr =  outStr + (QB.func_Chr(  161));
            } } else if (___v506980 ==  179) {___v1383297: { 
            outStr =  outStr + (QB.func_Chr(  162));
            } } else if (___v506980 ==  186) {___v6696478: { 
            outStr =  outStr + (QB.func_Chr(  163));
            } } else if (___v506980 ==  188) {___v8671363: { 
            outStr =  outStr + (QB.func_Chr(  129));
            } } else if (___v506980 ==  177) {___v3378422: { 
            outStr =  outStr + (QB.func_Chr(  164));
            } } else if (___v506980 ==  129) {___v4237103: { 
            outStr =  outStr + "A";
            } } else if (___v506980 ==  137) {___v6096486: { 
            outStr =  outStr + (QB.func_Chr(  144));
            } } else if (___v506980 ==  141) {___v9087062: { 
            outStr =  outStr + "I";
            } } else if (___v506980 ==  147) {___v8784156: { 
            outStr =  outStr + "O";
            } } else if (___v506980 ==  154) {___v561406: { 
            outStr =  outStr + "U";
            } } else if (___v506980 ==  156) {___v1999065: { 
            outStr =  outStr + (QB.func_Chr(  154));
            } } else if (___v506980 ==  145) {___v9252861: { 
            outStr =  outStr + (QB.func_Chr(  165));
            } } else { ___v7166154: { 
            outStr =  outStr + (QB.func_Mid(  s,    i,    2));
          }  } } 
         i = Math.round(  i +  2 );
      } else if ( b1 ==   194 &  i <(QB.func_Len(  s)) ) {
         b2 = Math.round( (QB.func_Asc( (QB.func_Mid(  s,    i +  1,    1)))) );
         ___v4766153: { var ___v1277227 =  b2; 
            if (___v1277227 ==  191) {___v8707944: { 
            outStr =  outStr + (QB.func_Chr(  168));
            } } else if (___v1277227 ==  161) {___v8031864: { 
            outStr =  outStr + (QB.func_Chr(  173));
            } } else { ___v3487226: { 
            outStr =  outStr + (QB.func_Mid(  s,    i,    2));
          }  } } 
         i = Math.round(  i +  2 );
      } else {
         outStr =  outStr + (QB.func_Chr(  b1));
         i = Math.round(  i +  1 );
      }
   }
   Utf8ToCp437 =  outStr;
return Utf8ToCp437;
}
async function func_Cp437ToUtf8(s/*STRING*/) {
if (QB.halted()) { return; }; 
var Cp437ToUtf8 = null;
/* implicit variables: */ 
   Cp437ToUtf8 =  s;
   return Cp437ToUtf8;
   var outStr = '';  /* STRING */ var i = 0;  /* LONG */ var c = 0;  /* INTEGER */ 
   outStr = "";
   var ___v2626260 = 0; ___l6214768: for ( i=  1; (1 > 0) ? ( i <= (QB.func_Len(  s))) : ( i >= (QB.func_Len(  s)));  i+=1) { if (QB.halted()) { return; } ___v2626260++;   if (___v2626260 % 100 == 0) { await QB.autoLimit(); }
      c = Math.round( (QB.func_Asc( (QB.func_Mid(  s,    i,    1)))) );
      ___v5006956: { var ___v3984435 =  c; 
         if (___v3984435 ==  160) {___v6023253: { 
         outStr =  outStr + (QB.func_Chr(  195))  + (QB.func_Chr(  161));
         } } else if (___v3984435 ==  130) {___v2597776: { 
         outStr =  outStr + (QB.func_Chr(  195))  + (QB.func_Chr(  169));
         } } else if (___v3984435 ==  161) {___v8378968: { 
         outStr =  outStr + (QB.func_Chr(  195))  + (QB.func_Chr(  173));
         } } else if (___v3984435 ==  162) {___v1396109: { 
         outStr =  outStr + (QB.func_Chr(  195))  + (QB.func_Chr(  179));
         } } else if (___v3984435 ==  163) {___v637532: { 
         outStr =  outStr + (QB.func_Chr(  195))  + (QB.func_Chr(  186));
         } } else if (___v3984435 ==  129) {___v9909723: { 
         outStr =  outStr + (QB.func_Chr(  195))  + (QB.func_Chr(  188));
         } } else if (___v3984435 ==  164) {___v5478771: { 
         outStr =  outStr + (QB.func_Chr(  195))  + (QB.func_Chr(  177));
         } } else if (___v3984435 ==  144) {___v5489768: { 
         outStr =  outStr + (QB.func_Chr(  195))  + (QB.func_Chr(  137));
         } } else if (___v3984435 ==  154) {___v4677356: { 
         outStr =  outStr + (QB.func_Chr(  195))  + (QB.func_Chr(  156));
         } } else if (___v3984435 ==  165) {___v1327849: { 
         outStr =  outStr + (QB.func_Chr(  195))  + (QB.func_Chr(  145));
         } } else if (___v3984435 ==  168) {___v3111601: { 
         outStr =  outStr + (QB.func_Chr(  194))  + (QB.func_Chr(  191));
         } } else if (___v3984435 ==  173) {___v9429657: { 
         outStr =  outStr + (QB.func_Chr(  194))  + (QB.func_Chr(  161));
         } } else { ___v4842554: { 
         outStr =  outStr + (QB.func_Chr(  c));
       }  } } 
   } 
   Cp437ToUtf8 =  outStr;
return Cp437ToUtf8;
}

}

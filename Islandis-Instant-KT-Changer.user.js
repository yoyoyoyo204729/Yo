// ==UserScript==
// @name         Island.is Instant KT Changer
// @namespace    http://tampermonkey.net/
// @version      1.0
// @description  Instantly changes kennitala on island.is
// @author       You
// @match        https://island.is/minarsidur/*
// @grant        none
// @downloadURL https://update.greasyfork.org/scripts/549623/Islandis%20Instant%20KT%20Changer.user.js
// @updateURL https://update.greasyfork.org/scripts/549623/Islandis%20Instant%20KT%20Changer.meta.js
// ==/UserScript==

(function() {
    'use strict';

    // 🎯 ONLY CHANGE THESE TWO LINES:
    const oldKT = '1507062620'; // OLD kennitala (FIND this)
    const newKT = '1507052620'; // NEW kennitala (REPLACE with this)

    // Create versions with dash
    const oldKTDash = oldKT.slice(0,6) + '-' + oldKT.slice(6);
    const newKTDash = newKT.slice(0,6) + '-' + newKT.slice(6);

    // FAST function to replace text
    function replaceKT() {
        // Use a TreeWalker to find ALL text nodes instantly
        const walker = document.createTreeWalker(
            document.body, 
            NodeFilter.SHOW_TEXT, 
            null, 
            false
        );

        let node;
        while (node = walker.nextNode()) {
            const text = node.nodeValue;
            // Check both versions at once for maximum speed
            if (text.includes(oldKT) || text.includes(oldKTDash)) {
                node.nodeValue = text
                    .replace(new RegExp(oldKT, 'g'), newKT)
                    .replace(new RegExp(oldKTDash, 'g'), newKTDash);
            }
        }
    }

    // INSTANT execution + mutation observer for dynamic content
    replaceKT(); // Run immediately

    const observer = new MutationObserver(replaceKT);
    observer.observe(document.body, { 
        childList: true, 
        subtree: true, 
        characterData: true 
    });

})();

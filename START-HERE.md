# Quantum Vikas को GitHub पर free चलाएँ

[Quantum Vikas खोलें](https://vikaspandayrk-cell.github.io/quantum-vikas/)

A2Z DSA Sheet में कोई भी topic खोलें। **Study material** में Hindi-English lesson, Java example और quiz हैं। **Video** पर एक external YouTube lesson खुलता है। सवाल के नाम पर click करके code लिखें। **Editorial** से approach और answer देखें। **Notes** में अपना dry run save करें।

**Filters** में Core चुनने पर 100 मूल सवाल और Combo चुनने पर 400 दो-भाग वाले अभ्यास दिखेंगे। Progress इसी browser में रहती है। Device बदलने के लिए Settings से JSON export और import करें।

## वेबसाइट का link बनाना

1. पहले ZIP extract करें। जिस folder में `index.html` है, उसे खोलें।
2. [GitHub पर नई repository बनाएँ](https://github.com/new)। Owner में अपना username चुनें। Repository का नाम `quantum-vikas` रखें। Free account पर Pages के लिए Public चुनें। Public repository की files कोई भी देख सकता है। इसमें निजी documents, passwords, API keys या progress backup कभी न रखें।
3. खाली repository के **uploading an existing file** link पर click करें। पुरानी repository में **Add file → Upload files** होता है। सभी निकाली हुई files और folders को साथ drag करें। ऊपर वाला पूरा folder डालने से index.html एक level नीचे चला जाएगा। ZIP को सीधे upload करने पर website नहीं चलेगी।
4. **Commit changes** करें। Code tab में `index.html` और `java-runtime` दोनों सीधे दिखाई देने चाहिए। `java-runtime/teavm/compiler.wasm` ज़रूर check करें। यह compiler का ज़रूरी हिस्सा है।
5. Repository में **Settings → Pages → Build and deployment → Source** खोलें। **Deploy from a branch** चुनें। Branch `main` और folder `/(root)` चुनकर Save करें।
6. **Actions** में Pages deployment सफल होने दें। **Settings → Pages → Visit site** से असली public link खोलें। Project site का सामान्य address `https://YOUR-USERNAME.github.io/quantum-vikas/` होगा।
7. **Java IDE → Run code** दबाएँ। Example input `2 3` का output `5` आना चाहिए। **Test all** पर तीनों cases पास होने चाहिए।

GitHub का [Pages setup guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site) भी देख सकते हैं।

## अपनी Java practice

- **Java IDE** में पूरा `public class Main` लिखें। Input पहले दें, फिर **Run code** दबाएँ। उदाहरण बदलें तो **Custom tests** के inputs और expected outputs भी बदलें। **Add case** से कुल 20 तक cases रख सकते हैं।
- **DSA Problems** में सवाल खोलें। Editor में जिस method पर TODO लिखा है, उसकी body पूरी करें। उसकी पुरानी `throw new UnsupportedOperationException(...)` line हटा दें। Class और method names को वैसा ही रखें।
- **Run code** editor में लिखे main को चलाता है। पहले से लिखे example के numbers बदलने के लिए main में array/argument बदलें। Standard input box का उपयोग तभी होता है जब आपका code System.in पढ़ता है।
- **Test case** selected case पर आपका method चलाता है। **Test all** उस सवाल के सभी दिए गए cases पर आपके methods को चलाता है। इस mode में आपका main नहीं चलता। Failed case खोलकर input, expected और actual output मिलाएँ। Output का क्रम और brackets भी मायने रखते हैं।
- **Load solution** reference code को editor में डालता है। पहले अपनी ज़रूरी draft को Download कर लें। **Reset** starter वापस लाता है। **Stop** से चल रहा program रोक सकते हैं।
- प्रगति पुराने address से नए पर ले जाने के लिए पुराने पेज पर **Settings → Export JSON** करें। नए पेज में **Settings → Import JSON** करें। Backup अपने पास रखें।

## बिना GitHub के computer पर चलाना

Java compiler के लिए सीधे double-click से खुला `file://` पेज काम नहीं करता। Python 3 installed हो तो extracted folder में terminal खोलकर एक command चलाएँ।

Windows

```sh
py -m http.server 8000 --bind 127.0.0.1
```

Linux या macOS

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

Browser में [http://127.0.0.1:8000/](http://127.0.0.1:8000/) खोलें। Terminal खुला रखें। बंद करने के लिए Ctrl+C दबाएँ।

अगर compiler load नहीं हो रहा है, तो current Chrome, Edge या Firefox में Pages का HTTPS address खोलें। पहली बार लगभग 8 MB की files load होंगी। भारी programs या सभी desktop Java libraries के लिए पूर्ण JDK की ज़रूरत पड़ सकती है। कोई paid API, token या server subscription नहीं चाहिए।

// The correct steps live here, not in a prompt. The model only decides which
// of these steps the learner mentioned. It never writes repair advice.
export const languages = {
  'ta-IN': {
    name: 'தமிழ்', model: 'bulbul:v3', speaker: 'ishita', clip: 'call-fan-ta.mp3',
    call: 'வணக்கம், எங்க வீட்டு ஃபேன் ஓடவே மாட்டேங்குது. சுவிட்ச் போட்டா உம்முனு சத்தம் மட்டும் வருது, ஆனா ஃபேன் சுத்த மாட்டேங்குது. இதை எப்படி சரி பண்ணுவீங்க?',
    missed: 'நீங்கள் இதைச் சொல்லவில்லை.', perfect: 'மிகவும் நன்று! எல்லாப் படிகளையும் சொன்னீர்கள்.',
    limitVisitor: 'நீங்கள் நிறைய முறை பயிற்சி செய்துவிட்டீர்கள். ஒரு மணி நேரம் கழித்து மீண்டும் வாருங்கள்.', limitDay: 'இன்றைய பயிற்சி அளவு முடிந்துவிட்டது. நாளை மீண்டும் வாருங்கள்.',
    ui: {
      title: 'முதல் அழைப்பு', heading: 'வாடிக்கையாளர் அழைக்கிறார்', lead: 'பிரச்சினையைக் கேளுங்கள். எப்படிச் சரிசெய்வீர்கள் என்று சொல்லுங்கள்.',
      answer: 'அழைப்பை எடுங்கள்', again: 'மீண்டும் கேளுங்கள்', speak: 'பேசிப் பதில் சொல்லுங்கள்', stop: 'முடித்ததும் அழுத்துங்கள்',
      type: 'எழுதிப் பதில் சொல்லுங்கள்', check: 'பதிலைச் சரிபார்', retry: 'மீண்டும் முயலுங்கள்',
      safety: 'முதலில் பாதுகாப்பு', work: 'பழுது நீக்கம்', you: 'நீங்கள் சொன்னது', said: 'சொன்னீர்கள்', missed: 'விடுபட்டது',
      score: '5 படிகளில் {n} சொன்னீர்கள்', off: 'ஐந்தும் சொன்னால்தான் ஃபேன் சுற்றும்.', on: 'ஃபேன் சுற்றுகிறது!',
      calling: 'அழைப்பு இணைகிறது…', listening: 'உங்கள் பதிலைக் கேட்கிறோம்…', checking: 'உங்கள் பதிலைச் சரிபார்க்கிறோம்…',
      empty: 'முதலில் உங்கள் பதிலைச் சொல்லுங்கள்.', mic: 'மைக் தடுக்கப்பட்டுள்ளது. உலாவியில் அனுமதியுங்கள், அல்லது பதிலை எழுதுங்கள்.',
      limit: 'நீங்கள் நிறைய முறை பயிற்சி செய்துவிட்டீர்கள். சிறிது நேரம் கழித்து மீண்டும் வாருங்கள்.', failed: 'ஏதோ தவறு நடந்தது. மீண்டும் முயலுங்கள்.',
      note: 'இது பயிற்சி மட்டுமே. உண்மையான மின் வேலையை, பயிற்சி பெற்ற எலக்ட்ரீஷியனுடன் கற்றுக்கொள்ளுங்கள்.',
    },
  },
  'en-IN': {
    name: 'English', model: 'bulbul:v4-flash', speaker: 'simran_en_customer', clip: 'call-fan-en.mp3',
    call: 'Hello, our fan just won\'t turn. When I switch it on, it only hums, but it doesn\'t spin. How will you fix it?',
    missed: 'You missed this.', perfect: 'Very good! You covered every step.',
    limitVisitor: 'You have practised a lot. Come back in an hour.', limitDay: 'Today\'s practice limit is used up. Come back tomorrow.',
    ui: {
      title: 'First Call', heading: 'A customer is calling', lead: 'Listen to the problem, then say how you would fix it.',
      answer: 'Answer the call', again: 'Hear it again', speak: 'Speak your answer', stop: 'Tap when you finish',
      type: 'Type your answer', check: 'Check my answer', retry: 'Try again',
      safety: 'Safety first', work: 'The repair', you: 'You said', said: 'Said', missed: 'Missed',
      score: 'You said {n} of 5 steps', off: 'The fan runs only when you say all five.', on: 'The fan is running!',
      calling: 'Connecting the call…', listening: 'Listening to your answer…', checking: 'Checking your answer…',
      empty: 'Give your answer first.', mic: 'The microphone is blocked. Allow it in the browser, or type your answer.',
      limit: 'You have practised a lot. Come back a little later.', failed: 'Something went wrong. Please try again.',
      note: 'Practice only. Learn real electrical work beside a trained electrician.',
    },
  },
};

export const steps = [
  { id: 'mcb_off', safety: true, meaning: 'Switches off the power at the MCB / circuit breaker / main. Turning off only the wall switch does NOT count.',
    text: { 'ta-IN': 'MCB-யில் மின்சாரத்தை அணைக்கவும். சுவர் சுவிட்சை மட்டும் அணைப்பது போதாது.', 'en-IN': 'Switch off the power at the MCB. The wall switch alone is not enough.' } },
  { id: 'test_dead', safety: true, meaning: 'Uses a tester or meter to confirm there is no current at the fan before touching wires.',
    text: { 'ta-IN': 'கம்பிகளைத் தொடும் முன் மின்சாரம் இல்லை என்று டெஸ்டரால் சரிபார்க்கவும்.', 'en-IN': 'Before touching any wire, check with a tester that there is no current.' } },
  { id: 'discharge', safety: true, meaning: 'Discharges the capacitor, or says it can hold charge, before touching it.',
    text: { 'ta-IN': 'கெப்பாசிட்டரைத் தொடும் முன் அதை டிஸ்சார்ஜ் செய்யவும். மின்சாரம் அணைத்த பிறகும் அதில் சார்ஜ் இருக்கலாம்.', 'en-IN': 'Discharge the capacitor before touching it. It can hold charge even with the power off.' } },
  { id: 'find_cause', safety: false, meaning: 'Identifies the capacitor as the likely cause of humming without spinning, or says they will test or check the capacitor.',
    text: { 'ta-IN': 'கெப்பாசிட்டரைச் சரிபார்க்கவும். சத்தம் வந்து ஃபேன் சுற்றாவிட்டால், பெரும்பாலும் அதுதான் பழுது.', 'en-IN': 'Check the capacitor. A fan that hums but does not spin often has a bad one.' } },
  { id: 'match_part', safety: false, meaning: 'Fits a replacement capacitor that matches the old one in value or rating (microfarad). Just saying "replace it" does NOT count.',
    text: { 'ta-IN': 'பழையதில் உள்ள அதே மைக்ரோஃபாரட் மதிப்புள்ள புதிய கெப்பாசிட்டரைப் பொருத்தவும்.', 'en-IN': 'Fit a new capacitor with the same microfarad value as the old one.' } },
];

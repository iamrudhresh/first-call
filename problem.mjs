// Every number on the landing page, checked against the original report.
// `page` is the page of the PDF, counting the cover as page 1.
export const sources = {
  ncrb: { url: 'https://www.ncrb.mha.gov.in/uploads/files/Table17allindia1.pdf', page: 1 },
  cagDeaths: { url: 'https://www.cag.org.in/sites/default/files/database/1.%20Electrical%20Safety%20Report.pdf', page: 13 },
  cagRepairs: { url: 'https://www.cag.org.in/sites/default/files/database/1.%20Electrical%20Safety%20Report.pdf', page: 34 },
  karnataka: { url: 'https://dgt.gov.in/sites/default/files/2024-05/Tracer%20Study%20of%20ITI%20Graduates%20in%20the%20state%20of%20Karnataka.pdf', page: 8 },
  niti: { url: 'https://niti.gov.in/sites/default/files/2023-02/ITI_Report_02022023_0.pdf', page: 44 },
};

export const numbers = {
  deathsIndia: 15861, deathsTamilNadu: 964, deathsPerDay: 43, // 15,861 over the 366 days of 2024
  repairs: { local: 51, licensed: 34, others: 15 }, // others: other 7, self 5, family 3
  training: { men: 18, women: 16 },
  instructors: 36,
};

export const home = {
  'ta-IN': {
    navProblem: 'பிரச்சினை', navHow: 'எப்படி உதவுகிறது', demo: 'நேரடி டெமோ', tryDemo: 'நேரடி டெமோவை முயலுங்கள்', seeProof: 'ஆதாரங்களைப் பாருங்கள்',
    headline: 'முதல் தவறை இங்கே செய்யுங்கள், மின்சாரம் பாயும் கம்பியில் அல்ல.',
    lead: 'புதிய எலக்ட்ரீஷியன்களுக்கான குரல் பயிற்சி. வாடிக்கையாளர் அழைப்பார். எப்படிச் சரிசெய்வீர்கள் என்று சொல்லுங்கள். விடுபட்ட பாதுகாப்புப் படிகளை ஆப் காட்டும்.',
    bulbs: '2024-இல் இந்தியாவில் ஒரு நாளைக்குச் சுமார் 43 பேர் மின்சாரம் தாக்கி இறந்தார்கள்.',
    bulbsNote: 'ஒரு பல்பு, ஒரு உயிர். ஆண்டு முழுவதும் 15,861 பேர், அவர்களில் 964 பேர் தமிழ்நாட்டில். இதில் எலக்ட்ரீஷியன்கள் மட்டுமல்ல, எல்லோரும் அடங்குவர்.',
    problem: 'புதிய எலக்ட்ரீஷியன்கள் போதிய பயிற்சி இல்லாமல் வேலையைத் தொடங்குகிறார்கள்',
    repairs: 'வீட்டுப் பழுதுகளில் பாதியைச் சரிசெய்வது உள்ளூர் எலக்ட்ரீஷியன்கள்', repairsNote: 'அவர்களிடம் உரிமம் இல்லாமலும் இருக்கலாம். தமிழ்நாட்டின் நான்கு மாவட்டங்களில் 789 வீடுகளில் எடுத்த கணக்கெடுப்பு.',
    local: 'உள்ளூர் எலக்ட்ரீஷியன்', licensed: 'உரிமம் பெற்றவர்', others: 'பிறர்',
    training: 'ஐந்தில் ஒருவருக்கும் குறைவானவர்களுக்கே பணியிடப் பயிற்சி கிடைத்தது', trainingNote: 'கர்நாடகாவில் எல்லாப் பிரிவுகளிலும் ITI முடித்தவர்களில், படிக்கும்போது பணியிடப் பயிற்சி அல்லது இன்டர்ன்ஷிப் பெற்றவர்கள். ஒரு புள்ளி, நூறில் ஒருவர்.',
    men: 'ஆண்கள்', women: 'பெண்கள்',
    instructors: 'கற்றுக்கொடுக்க ஆசிரியர்களும் போதவில்லை', instructorsNote: 'ITI ஆசிரியர் பணியிடங்களில் 36% மட்டுமே நிரப்பப்பட்டிருந்தன. 25 இடங்களில் 9 என்பதற்குச் சமம். இது 2022-இல் அரசுத் தளத்தில் இருந்த தரவு. அதில் சில பதிவுகள் புதுப்பிக்கப்படவில்லை என்று அறிக்கையே சொல்கிறது.',
    filled: 'நிரப்பப்பட்டவை',
    how: 'ஆபத்து இல்லாமல் பயிற்சி செய்யுங்கள்',
    steps: [['அழைப்பைக் கேளுங்கள்', 'ஃபேன் ஓடவில்லை என்று வாடிக்கையாளர் தமிழிலோ ஆங்கிலத்திலோ பேசுவார்.'], ['பதில் சொல்லுங்கள்', 'என்ன செய்வீர்கள் என்று உங்கள் சொந்த வார்த்தைகளில் பேசுங்கள்.'], ['விடுபட்டதைப் பாருங்கள்', 'சொன்ன படிகள் ஒளிரும். விடுபட்ட பாதுகாப்புப் படி முதலில் சொல்லப்படும்.']],
    sources: 'எல்லா எண்களும் ஆதாரங்களும்', thFact: 'தகவல்', thNumber: 'எண்', thSource: 'ஆதாரம்',
    rows: ['2024-இல் இந்தியாவில் மின்சாரம் தாக்கி இறந்தவர்கள்', 'அவர்களில் தமிழ்நாட்டில்', 'வீட்டுப் பழுது பார்ப்பவர்: உள்ளூர் / உரிமம் பெற்றவர் / மற்றவர்கள்', 'பணியிடப் பயிற்சி பெற்ற ITI மாணவர்கள்: ஆண்கள் / பெண்கள்', 'நிரப்பப்பட்ட ITI ஆசிரியர் பணியிடங்கள்'],
    claim: 'First Call பாதுகாப்பான பயிற்சியைத் தருகிறது. இது விபத்துகளைக் குறைக்கிறது என்று நாங்கள் இன்னும் அளவிடவில்லை.',
  },
  'en-IN': {
    navProblem: 'The problem', navHow: 'How it helps', demo: 'Live demo', tryDemo: 'Try the live demo', seeProof: 'See the evidence',
    headline: 'Make your first mistake here, not on a live wire.',
    lead: 'Voice practice for new electricians. A customer calls, you say how you would fix the problem, and the app shows the safety steps you missed.',
    bulbs: 'About 43 people a day died of electrocution in India in 2024.',
    bulbsNote: 'One bulb, one life. That is 15,861 people in the year, 964 of them in Tamil Nadu. The count covers everyone, not only electricians.',
    problem: 'New electricians start work without enough practice',
    repairs: 'Local electricians do half of all home repairs', repairsNote: 'They may not be licensed. From a survey of 789 homes in four Tamil Nadu districts.',
    local: 'Local electrician', licensed: 'Licensed electrician', others: 'Others',
    training: 'Fewer than one in five trained on a real job', trainingNote: 'ITI graduates of all trades in Karnataka who had on-the-job training or an internship during their course. Each dot is one in a hundred.',
    men: 'Men', women: 'Women',
    instructors: 'There are not enough teachers either', instructorsNote: 'Only 36% of approved ITI instructor posts were filled, the same as 9 in every 25. This is 2022 data from a government portal, and the report itself warns that some records there were out of date.',
    filled: 'Filled',
    how: 'Practise where nothing can hurt you',
    steps: [['Hear the call', 'A customer explains, in Tamil or English, that their fan will not spin.'], ['Say what you would do', 'Answer aloud in your own words, as you would on the job.'], ['See what you missed', 'The steps you said light up. A missed safety step is read out first.']],
    sources: 'Every number and its source', thFact: 'Fact', thNumber: 'Number', thSource: 'Source',
    rows: ['Electrocution deaths in India, 2024', 'Of those, in Tamil Nadu', 'Who does home repairs: local / licensed / others', 'ITI graduates who had on-the-job training: men / women', 'ITI instructor posts filled'],
    claim: 'First Call gives safe practice. We have not yet measured whether it reduces accidents.',
  },
};

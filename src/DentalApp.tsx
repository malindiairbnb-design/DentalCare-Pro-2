import React, { useState, useEffect } from 'react';
import { Heart, User, BookOpen, Calendar, Bell, Settings, Baby, Users, Smile, AlertCircle, Moon, Sun, MapPin, GraduationCap, Home, CheckCircle, Clock } from 'lucide-react';

const DentalApp = () => {
  const [currentTab, setCurrentTab] = useState('home');
  const [userProfile, setUserProfile] = useState({
    name: '',
    age: '',
    gender: '',
    userType: '',
    isPregnant: false,
    hasChildren: false,
    isDiabetic: false,
    smokingStatus: '',
    preExistingConditions: [],
    children: []
  });
  const [darkMode, setDarkMode] = useState(false);
  const [themeColor, setThemeColor] = useState('blue');
  const [dailyTracking, setDailyTracking] = useState({
    morningBrush: false,
    eveningBrush: false,
    flossing: false,
    date: new Date().toDateString()
  });
  const [appointments, setAppointments] = useState([]);
  const [showProfile, setShowProfile] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('dentalProfile');
    if (saved) {
      setUserProfile(JSON.parse(saved));
    }
    const savedTheme = localStorage.getItem('darkMode');
    if (savedTheme) setDarkMode(JSON.parse(savedTheme));
    const savedColor = localStorage.getItem('themeColor');
    if (savedColor) setThemeColor(savedColor);
    
    const savedTracking = localStorage.getItem('dailyTracking');
    if (savedTracking) {
      const parsed = JSON.parse(savedTracking);
      if (parsed.date !== new Date().toDateString()) {
        setDailyTracking({
          morningBrush: false,
          eveningBrush: false,
          flossing: false,
          date: new Date().toDateString()
        });
      } else {
        setDailyTracking(parsed);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('dentalProfile', JSON.stringify(userProfile));
  }, [userProfile]);

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem('themeColor', themeColor);
  }, [themeColor]);

  useEffect(() => {
    localStorage.setItem('dailyTracking', JSON.stringify(dailyTracking));
  }, [dailyTracking]);

  const getCurrentHour = () => new Date().getHours();

  const canBrushEvening = () => {
    const hour = getCurrentHour();
    return hour >= 17 || hour < 6;
  };

  const canBrushMorning = () => {
    const hour = getCurrentHour();
    return hour >= 6 && hour < 12;
  };

  const themeColors = {
    blue: { primary: 'bg-blue-600', secondary: 'bg-blue-500', text: 'text-blue-600', hover: 'hover:bg-blue-700' },
    green: { primary: 'bg-green-600', secondary: 'bg-green-500', text: 'text-green-600', hover: 'hover:bg-green-700' },
    purple: { primary: 'bg-purple-600', secondary: 'bg-purple-500', text: 'text-purple-600', hover: 'hover:bg-purple-700' },
    pink: { primary: 'bg-pink-600', secondary: 'bg-pink-500', text: 'text-pink-600', hover: 'hover:bg-pink-700' }
  };

  const currentTheme = themeColors[themeColor];

  const HomeTab = () => (
    <div className="space-y-6 pb-20">
      <div className={`${currentTheme.primary} text-white p-6 rounded-lg`}>
        <h1 className="text-2xl font-bold mb-2">Welcome to DentalCare Pro! 🦷</h1>
        <p className="text-sm opacity-90">Your complete oral health companion</p>
      </div>

      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          <CheckCircle className="w-6 h-6" />
          Daily Oral Care Tracker
        </h2>
        <div className="space-y-3">
          <button
            onClick={() => canBrushMorning() && setDailyTracking({...dailyTracking, morningBrush: !dailyTracking.morningBrush})}
            disabled={!canBrushMorning()}
            className={`w-full p-4 rounded-lg flex items-center justify-between ${
              dailyTracking.morningBrush 
                ? 'bg-green-100 dark:bg-green-900' 
                : canBrushMorning() 
                  ? 'bg-gray-100 dark:bg-gray-700 hover:bg-gray-200' 
                  : 'bg-gray-50 dark:bg-gray-800 opacity-50 cursor-not-allowed'
            }`}
          >
            <span className="font-medium">Morning Brush (6AM-12PM)</span>
            <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
              dailyTracking.morningBrush ? 'bg-green-500 border-green-500' : 'border-gray-400'
            }`}>
              {dailyTracking.morningBrush && <CheckCircle className="w-4 h-4 text-white" />}
            </div>
          </button>

          <button
            onClick={() => canBrushEvening() && setDailyTracking({...dailyTracking, eveningBrush: !dailyTracking.eveningBrush})}
            disabled={!canBrushEvening()}
            className={`w-full p-4 rounded-lg flex items-center justify-between ${
              dailyTracking.eveningBrush 
                ? 'bg-green-100 dark:bg-green-900' 
                : canBrushEvening() 
                  ? 'bg-gray-100 dark:bg-gray-700 hover:bg-gray-200' 
                  : 'bg-gray-50 dark:bg-gray-800 opacity-50 cursor-not-allowed'
            }`}
          >
            <span className="font-medium">Evening Brush (After 5PM)</span>
            <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
              dailyTracking.eveningBrush ? 'bg-green-500 border-green-500' : 'border-gray-400'
            }`}>
              {dailyTracking.eveningBrush && <CheckCircle className="w-4 h-4 text-white" />}
            </div>
          </button>

          <button
            onClick={() => setDailyTracking({...dailyTracking, flossing: !dailyTracking.flossing})}
            className={`w-full p-4 rounded-lg flex items-center justify-between ${
              dailyTracking.flossing ? 'bg-green-100 dark:bg-green-900' : 'bg-gray-100 dark:bg-gray-700 hover:bg-gray-200'
            }`}
          >
            <span className="font-medium">Daily Flossing</span>
            <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
              dailyTracking.flossing ? 'bg-green-500 border-green-500' : 'border-gray-400'
            }`}>
              {dailyTracking.flossing && <CheckCircle className="w-4 h-4 text-white" />}
            </div>
          </button>
        </div>
      </div>

      <div className="bg-yellow-50 dark:bg-yellow-900 p-4 rounded-lg border-l-4 border-yellow-500">
        <h3 className="font-bold mb-2 flex items-center gap-2">
          <Bell className="w-5 h-5" />
          Daily Tip
        </h3>
        <p className="text-sm">
          {userProfile.userType === 'pregnant' 
            ? "Pregnancy gingivitis is common. Rinse with saltwater and maintain gentle brushing to protect your gums during pregnancy."
            : userProfile.isDiabetic
            ? "People with diabetes are more prone to gum disease. Monitor your blood sugar and maintain excellent oral hygiene."
            : "Floss daily! It removes 40% of plaque that brushing alone can't reach. Make it a habit before bedtime."}
        </p>
      </div>

      {userProfile.userType === 'pregnant' && (
        <div className={`${currentTheme.secondary} text-white p-6 rounded-lg`}>
          <h3 className="font-bold mb-2 flex items-center gap-2">
            <Baby className="w-5 h-5" />
            Pregnancy Dental Care
          </h3>
          <p className="text-sm">You're in a special stage! Monitor your gum health closely and maintain calcium-rich diet.</p>
        </div>
      )}
    </div>
  );

  const LearnTab = () => {
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [selectedProcedure, setSelectedProcedure] = useState(null);

    const procedures = {
      preventive: [
        {
          name: "Regular Cleaning (Prophylaxis)",
          types: ["Standard Cleaning", "Deep Cleaning (Scaling & Root Planing)", "Periodontal Maintenance"],
          description: "Professional teeth cleaning removes plaque and tartar buildup that regular brushing can't reach. Recommended every 6 months for optimal oral health.",
          beforeCare: "Brush and floss normally. Inform your dentist of any sensitivity or bleeding gums.",
          afterCare: "Avoid hot/cold foods for 24 hours if sensitivity occurs. Resume normal brushing immediately.",
          expectedOutcome: "Cleaner teeth, fresher breath, and reduced risk of cavities and gum disease."
        },
        {
          name: "Fluoride Treatment",
          types: ["Topical Fluoride", "Fluoride Varnish", "Fluoride Gel"],
          description: "Application of concentrated fluoride to strengthen tooth enamel and prevent decay. Especially beneficial for children and those prone to cavities.",
          beforeCare: "Clean teeth thoroughly before treatment.",
          afterCare: "Avoid eating or drinking for 30 minutes after treatment. No brushing for 4-6 hours.",
          expectedOutcome: "Stronger enamel and reduced cavity risk for several months."
        },
        {
          name: "Dental Sealants",
          types: ["Resin-based Sealants", "Glass Ionomer Sealants"],
          description: "Protective coating applied to chewing surfaces of back teeth to prevent decay in grooves and pits.",
          beforeCare: "Teeth must be clean and dry for proper application.",
          afterCare: "Avoid hard or sticky foods for 24 hours. Regular brushing and flossing.",
          expectedOutcome: "Protection lasts 5-10 years, significantly reducing cavity risk."
        }
      ],
      restorative: [
        {
          name: "Dental Fillings",
          types: ["Composite (Tooth-colored)", "Amalgam (Silver)", "Gold Fillings", "Ceramic Fillings", "Glass Ionomer"],
          description: "Restoration of teeth damaged by decay. Material is used to fill cavities and restore tooth structure.",
          beforeCare: "Local anesthesia will be administered. Discuss any allergies with your dentist.",
          afterCare: "Avoid chewing on the filled side for 24 hours (amalgam). Composite fillings set immediately. Some sensitivity is normal for a few days.",
          expectedOutcome: "Restored tooth function and prevention of further decay. Fillings can last 5-15 years depending on material."
        },
        {
          name: "Dental Crowns",
          types: ["Porcelain", "Ceramic", "Metal", "Porcelain-fused-to-metal", "Zirconia", "E-max"],
          description: "Cap placed over a damaged tooth to restore its shape, size, strength, and appearance. Used for severely decayed or broken teeth.",
          beforeCare: "Tooth preparation requires local anesthesia. May need temporary crown while permanent one is made.",
          afterCare: "Avoid sticky foods. Practice good oral hygiene. May have sensitivity initially.",
          expectedOutcome: "Crowns last 10-15 years with proper care. Fully restored tooth function and appearance."
        },
        {
          name: "Dental Bridges",
          types: ["Traditional Bridge", "Cantilever Bridge", "Maryland Bridge", "Implant-supported Bridge"],
          description: "Prosthetic device used to replace one or more missing teeth by anchoring to adjacent teeth or implants.",
          beforeCare: "Adjacent teeth may need preparation. Multiple visits required.",
          afterCare: "Special flossing techniques needed. Regular cleaning appointments. Avoid very hard foods.",
          expectedOutcome: "Bridges last 5-15 years. Restores ability to chew and speak properly."
        },
        {
          name: "Root Canal Treatment",
          types: ["Single Root Canal", "Multi-root Canal", "Retreatment", "Apicoectomy"],
          description: "Procedure to remove infected or damaged pulp from inside a tooth, clean and disinfect the area, then fill and seal it.",
          beforeCare: "Antibiotics may be prescribed if infection present. Local anesthesia will be used.",
          afterCare: "Avoid chewing on treated tooth until permanent restoration. Take prescribed pain medication. May need crown afterward.",
          expectedOutcome: "Saves the natural tooth. Success rate over 95%. Tooth may darken slightly."
        },
        {
          name: "Dental Implants",
          types: ["Single Tooth Implant", "All-on-4", "All-on-6", "Implant-supported Bridge", "Mini Implants", "Zygomatic Implants"],
          description: "Titanium posts surgically placed in jawbone to replace tooth roots. Most durable tooth replacement option.",
          beforeCare: "Comprehensive examination and bone assessment. May require bone graft. Good overall health required.",
          afterCare: "Soft diet for 1-2 weeks. Excellent oral hygiene. Avoid smoking. Multiple healing periods needed.",
          expectedOutcome: "Can last lifetime with proper care. Success rate 95-98%. Natural look and function."
        },
        {
          name: "Dentures",
          types: ["Complete Dentures", "Partial Dentures", "Immediate Dentures", "Implant-retained Dentures", "Flexible Dentures"],
          description: "Removable prosthetic devices to replace missing teeth and surrounding tissues.",
          beforeCare: "Impressions of mouth needed. May require tooth extractions.",
          afterCare: "Remove and clean daily. Soak overnight. Regular dental checkups. May need adjustments.",
          expectedOutcome: "Restored ability to eat and speak. Improved facial appearance. Replacement needed every 5-8 years."
        }
      ],
      cosmetic: [
        {
          name: "Teeth Whitening",
          types: ["In-office Whitening", "Take-home Trays", "Laser Whitening", "Over-the-counter Products"],
          description: "Bleaching procedures to lighten tooth color and remove stains and discoloration.",
          beforeCare: "Professional cleaning recommended first. Check for cavities or gum disease.",
          afterCare: "Avoid staining foods/drinks for 48 hours (coffee, wine, berries). Use sensitivity toothpaste if needed.",
          expectedOutcome: "Teeth can lighten 3-8 shades. Results last 6 months to 2 years with proper maintenance."
        },
        {
          name: "Dental Veneers",
          types: ["Porcelain Veneers", "Composite Veneers", "Lumineers", "Removable Veneers"],
          description: "Thin shells bonded to front of teeth to improve appearance. Corrects chips, gaps, discoloration, or misshapen teeth.",
          beforeCare: "Tooth preparation involves removing small amount of enamel. Temporary veneers while permanent ones made.",
          afterCare: "Avoid biting hard objects. Good oral hygiene. May need nightguard if you grind teeth.",
          expectedOutcome: "Porcelain veneers last 10-15 years. Dramatic smile transformation. Natural appearance."
        },
        {
          name: "Dental Bonding",
          types: ["Direct Bonding", "Indirect Bonding"],
          description: "Tooth-colored resin applied to repair chips, close gaps, or change tooth shape. Quick and affordable cosmetic fix.",
          beforeCare: "Minimal tooth preparation. Usually no anesthesia needed.",
          afterCare: "Avoid staining foods for 48 hours. Normal brushing and flossing.",
          expectedOutcome: "Lasts 3-10 years. Immediate results. May need touch-ups over time."
        },
        {
          name: "Orthodontic Treatment",
          types: ["Traditional Metal Braces", "Ceramic Braces", "Lingual Braces", "Invisalign", "Clear Aligners", "Retainers"],
          description: "Correction of misaligned teeth and bite issues using braces or clear aligners.",
          beforeCare: "Comprehensive orthodontic examination. May need tooth extractions or other prep work.",
          afterCare: "Excellent oral hygiene critical. Avoid hard/sticky foods with braces. Wear retainer as directed after treatment.",
          expectedOutcome: "Treatment lasts 12-36 months. Straighter teeth, improved bite, better oral health. Permanent results with retainer use."
        },
        {
          name: "Gum Contouring",
          types: ["Laser Gum Contouring", "Surgical Gum Contouring", "Crown Lengthening"],
          description: "Reshaping of gum line to improve smile aesthetics. Treats 'gummy smile' or uneven gums.",
          beforeCare: "Local anesthesia used. Discuss medications with dentist.",
          afterCare: "Soft diet for few days. Avoid hot foods. Use prescribed mouthwash. Healing takes 1-2 weeks.",
          expectedOutcome: "Permanent results. More balanced smile. Minimal discomfort with laser treatment."
        }
      ],
      extraction: [
        {
          name: "Simple Tooth Extraction",
          types: ["Routine Extraction", "Forceps Extraction"],
          description: "Removal of visible tooth that can be extracted in one piece. Common for damaged or decayed teeth.",
          beforeCare: "Inform dentist of all medications. Local anesthesia will be administered.",
          afterCare: "Bite on gauze for 30-60 minutes. No smoking, straws, or spitting for 24 hours. Soft diet for few days. Pain medication as prescribed.",
          expectedOutcome: "Healing takes 1-2 weeks. Socket fills with bone over several months."
        },
        {
          name: "Surgical Extraction",
          types: ["Impacted Tooth Extraction", "Wisdom Tooth Extraction", "Surgical Removal with Bone Removal"],
          description: "Removal of teeth that cannot be easily accessed, often requiring incision in gum. Common for wisdom teeth.",
          beforeCare: "May require sedation or general anesthesia. Arrange for someone to drive you home.",
          afterCare: "Apply ice packs for swelling. Take antibiotics if prescribed. No smoking for 72 hours. Soft/liquid diet. Keep area clean.",
          expectedOutcome: "More recovery time needed (3-7 days). Swelling and discomfort normal for few days. Full healing takes several weeks."
        }
      ]
    };

    return (
      <div className="space-y-6 pb-20">
        <div className={`${currentTheme.primary} text-white p-6 rounded-lg`}>
          <h2 className="text-2xl font-bold mb-2">Learn About Dental Care</h2>
          <p className="text-sm opacity-90">Comprehensive dental procedures guide</p>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
          <h3 className="font-bold mb-4">Dentistry Categories</h3>
          <div className="grid grid-cols-1 gap-3">
            <button
              onClick={() => setSelectedCategory('preventive')}
              className={`p-4 rounded-lg text-left ${selectedCategory === 'preventive' ? currentTheme.primary + ' text-white' : 'bg-gray-100 dark:bg-gray-700'}`}
            >
              <h4 className="font-bold">Preventive Dentistry</h4>
              <p className="text-sm opacity-80">Regular care to prevent dental problems before they occur</p>
            </button>
            <button
              onClick={() => setSelectedCategory('restorative')}
              className={`p-4 rounded-lg text-left ${selectedCategory === 'restorative' ? currentTheme.primary + ' text-white' : 'bg-gray-100 dark:bg-gray-700'}`}
            >
              <h4 className="font-bold">Restorative Dentistry</h4>
              <p className="text-sm opacity-80">Repair and restore damaged or missing teeth</p>
            </button>
            <button
              onClick={() => setSelectedCategory('cosmetic')}
              className={`p-4 rounded-lg text-left ${selectedCategory === 'cosmetic' ? currentTheme.primary + ' text-white' : 'bg-gray-100 dark:bg-gray-700'}`}
            >
              <h4 className="font-bold">Cosmetic Dentistry</h4>
              <p className="text-sm opacity-80">Improve the appearance of your smile</p>
            </button>
            <button
              onClick={() => setSelectedCategory('extraction')}
              className={`p-4 rounded-lg text-left ${selectedCategory === 'extraction' ? currentTheme.primary + ' text-white' : 'bg-gray-100 dark:bg-gray-700'}`}
            >
              <h4 className="font-bold">Tooth Extraction</h4>
              <p className="text-sm opacity-80">Removal of problematic teeth</p>
            </button>
          </div>
        </div>

        {selectedCategory && (
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
            <h3 className="font-bold mb-4">Procedures</h3>
            <div className="space-y-3">
              {procedures[selectedCategory].map((proc, idx) => (
                <div key={idx}>
                  <button
                    onClick={() => setSelectedProcedure(selectedProcedure === idx ? null : idx)}
                    className="w-full p-4 bg-gray-100 dark:bg-gray-700 rounded-lg text-left hover:bg-gray-200 dark:hover:bg-gray-600"
                  >
                    <h4 className="font-bold">{proc.name}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Click to expand</p>
                  </button>
                  {selectedProcedure === idx && (
                    <div className="mt-3 p-4 bg-blue-50 dark:bg-gray-700 rounded-lg space-y-3">
                      <div>
                        <h5 className="font-bold mb-1">Description</h5>
                        <p className="text-sm">{proc.description}</p>
                      </div>
                      <div>
                        <h5 className="font-bold mb-1">Types Available</h5>
                        <ul className="list-disc list-inside text-sm">
                          {proc.types.map((type, i) => <li key={i}>{type}</li>)}
                        </ul>
                      </div>
                      <div>
                        <h5 className="font-bold mb-1">Before the Procedure</h5>
                        <p className="text-sm">{proc.beforeCare}</p>
                      </div>
                      <div>
                        <h5 className="font-bold mb-1">After Care</h5>
                        <p className="text-sm">{proc.afterCare}</p>
                      </div>
                      <div>
                        <h5 className="font-bold mb-1">Expected Outcome</h5>
                        <p className="text-sm">{proc.expectedOutcome}</p>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
          <h3 className="font-bold mb-4 flex items-center gap-2">
            <MapPin className="w-5 h-5" />
            Find Dentists Near You
          </h3>
          <p className="text-sm mb-4">Looking for a dentist in your area?</p>
          <button
            onClick={() => window.open('https://www.google.com/maps/search/dentist+near+me', '_blank')}
            className={`w-full ${currentTheme.primary} ${currentTheme.hover} text-white py-3 rounded-lg font-medium`}
          >
            Open Google Maps
          </button>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
          <h3 className="font-bold mb-4 flex items-center gap-2">
            <GraduationCap className="w-5 h-5" />
            Dental Education Programs
          </h3>
          <p className="text-sm mb-4">
            Interested in a career in dentistry? Here are educational paths available:
          </p>
          <div className="space-y-3">
            <div className="p-4 bg-gray-100 dark:bg-gray-700 rounded-lg">
              <h4 className="font-bold">Bachelor of Dental Surgery (BDS)</h4>
              <p className="text-sm">Duration: 4-5 years</p>
              <p className="text-sm">Requirements: High school diploma with science subjects (Biology, Chemistry, Physics)</p>
            </div>
            <div className="p-4 bg-gray-100 dark:bg-gray-700 rounded-lg">
              <h4 className="font-bold">Doctor of Dental Medicine (DMD/DDS)</h4>
              <p className="text-sm">Duration: 4 years (post-bachelor)</p>
              <p className="text-sm">Requirements: Bachelor's degree, DAT exam, prerequisite courses</p>
            </div>
            <div className="p-4 bg-gray-100 dark:bg-gray-700 rounded-lg">
              <h4 className="font-bold">Dental Hygienist</h4>
              <p className="text-sm">Duration: 2-3 years</p>
              <p className="text-sm">Requirements: High school diploma, associate degree program</p>
            </div>
            <div className="p-4 bg-gray-100 dark:bg-gray-700 rounded-lg">
              <h4 className="font-bold">Dental Assistant</h4>
              <p className="text-sm">Duration: 9-11 months</p>
              <p className="text-sm">Requirements: High school diploma, certificate program</p>
            </div>
            <div className="p-4 bg-gray-100 dark:bg-gray-700 rounded-lg">
              <h4 className="font-bold">Specialized Dental Programs</h4>
              <p className="text-sm">Orthodontics, Periodontics, Oral Surgery, Pediatric Dentistry, Endodontics</p>
              <p className="text-sm">Duration: 2-6 years (post-dental degree)</p>
            </div>
          </div>
          <p className="text-xs mt-4 text-gray-600 dark:text-gray-400">
            Note: Search for dental schools in your country for specific programs and requirements.
          </p>
        </div>
      </div>
    );
  };

  const ProfileTab = () => (
    <div className="space-y-6 pb-20">
      <div className={`${currentTheme.primary} text-white p-6 rounded-lg`}>
        <h2 className="text-2xl font-bold mb-2">Your Profile</h2>
        <p className="text-sm opacity-90">Personalize your dental care experience</p>
      </div>

      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md space-y-4">
        <div>
          <label className="block font-medium mb-2">Name</label>
          <input
            type="text"
            value={userProfile.name}
            onChange={(e) => setUserProfile({...userProfile, name: e.target.value})}
            className="w-full p-3 border rounded-lg dark:bg-gray-700 dark:border-gray-600"
            placeholder="Enter your name"
          />
        </div>

        <div>
          <label className="block font-medium mb-2">Age</label>
          <input
            type="number"
            value={userProfile.age}
            onChange={(e) => setUserProfile({...userProfile, age: e.target.value})}
            className="w-full p-3 border rounded-lg dark:bg-gray-700 dark:border-gray-600"
            placeholder="Enter your age"
          />
        </div>

        <div>
          <label className="block font-medium mb-2">Gender</label>
          <select
            value={userProfile.gender}
            onChange={(e) => setUserProfile({...userProfile, gender: e.target.value})}
            className="w-full p-3 border rounded-lg dark:bg-gray-700 dark:border-gray-600"
          >
            <option value="">Select gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div>
          <label className="block font-medium mb-2">I am a...</label>
          <select
            value={userProfile.userType}
            onChange={(e) => setUserProfile({...userProfile, userType: e.target.value})}
            className="w-full p-3 border rounded-lg dark:bg-gray-700 dark:border-gray-600"
          >
            <option value="">Select your status</option>
            <option value="child">Child (0-12 years)</option>
            <option value="teenager">Teenager (13-19 years)</option>
            <option value="adult">Adult (20+ years)</option>
            <option value="pregnant">Pregnant Mother</option>
            <option value="parent">Parent with Young Children</option>
            <option value="senior">Senior (65+ years)</option>
          </select>
        </div>

        {userProfile.gender === 'female' && (
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="pregnant"
              checked={userProfile.isPregnant}
              onChange={(e) => setUserProfile({...userProfile, isPregnant: e.target.checked})}
              className="w-5 h-5"
            />
            <label htmlFor="pregnant" className="font-medium">I am currently pregnant</label>
          </div>
        )}

        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            id="hasChildren"
            checked={userProfile.hasChildren}
            onChange={(e) => setUserProfile({...userProfile, hasChildren: e.target.checked})}
            className="w-5 h-5"
          />
          <label htmlFor="hasChildren" className="font-medium">I have children</label>
        </div>

        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            id="diabetic"
            checked={userProfile.isDiabetic}
            onChange={(e) => setUserProfile({...userProfile, isDiabetic: e.target.checked})}
            className="w-5 h-5"
          />
          <label htmlFor="diabetic" className="font-medium">I have diabetes</label>
        </div>

        <div>
          <label className="block font-medium mb-2">Smoking Status</label>
          <select
            value={userProfile.smokingStatus}
            onChange={(e) => setUserProfile({...userProfile, smokingStatus: e.target.value})}
            className="w-full p-3 border rounded-lg dark:bg-gray-700 dark:border-gray-600"
          >
            <option value="">Select status</option>
            <option value="never">Never smoked</option>
            <option value="former">Former smoker</option>
            <option value="current">Current smoker</option>
          </select>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
        <h3 className="font-bold mb-4">Theme Customization</h3>
        <div className="space-y-4">
          <div>
            <label className="block font-medium mb-2">Theme Color</label>
            <div className="grid grid-cols-4 gap-3">
              {Object.keys(themeColors).map(color => (
                <button
                  key={color}
                  onClick={() => setThemeColor(color)}
                  className={`p-4 rounded-lg ${themeColors[color].primary} ${themeColor === color ? 'ring-4 ring-offset-2 ring-gray-400' : ''}`}
                />
              ))}
            </div>
          </div>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="w-full p-4 bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-between hover:bg-gray-200 dark:hover:bg-gray-600"
          >
            <span className="font-medium">Dark Mode</span>
            {darkMode ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {userProfile.isDiabetic && (
        <div className="bg-red-50 dark:bg-red-900 p-6 rounded-lg">
          <h3 className="font-bold mb-2 flex items-center gap-2">
            <AlertCircle className="w-5 h-5" />
            Diabetes & Oral Health
          </h3>
          <p className="text-sm mb-3">People with diabetes have higher risk of:</p>
          <ul className="text-sm space-y-1 list-disc list-inside">
            <li>Gum disease (periodontitis)</li>
            <li>Dry mouth and oral infections</li>
            <li>Slow healing after dental procedures</li>
            <li>Thrush (fungal infection)</li>
          </ul>
          <div className="mt-4 p-3 bg-white dark:bg-red-800 rounded">
            <p className="text-sm font-medium">Tips for diabetics:</p>
            <ul className="text-sm mt-2 space-y-1">
              <li>• Control blood sugar levels</li>
              <li>• Brush and floss meticulously</li>
              <li>• Visit dentist every 3-4 months</li>
              <li>• Inform dentist of your diabetes</li>
              <li>• Schedule morning appointments</li>
            </ul>
          </div>
        </div>
      )}

      {userProfile.smokingStatus === 'current' && (
        <div className="bg-orange-50 dark:bg-orange-900 p-6 rounded-lg">
          <h3 className="font-bold mb-2 flex items-center gap-2">
            <AlertCircle className="w-5 h-5" />
            Smoking & Oral Health
          </h3>
          <p className="text-sm mb-3">Smoking significantly impacts oral health:</p>
          <ul className="text-sm space-y-1 list-disc list-inside">
            <li>Increases risk of gum disease and tooth loss</li>
            <li>Delays healing after dental procedures</li>
            <li>Causes bad breath and tooth discoloration</li>
            <li>Higher risk of oral cancer</li>
            <li>Reduces success rate of dental implants</li>
          </ul>
          <div className="mt-4 p-3 bg-white dark:bg-orange-800 rounded">
            <p className="text-sm font-bold">We strongly recommend quitting smoking.</p>
            <p className="text-sm mt-2">Consider: nicotine replacement therapy, support groups, or consulting your doctor about cessation programs.</p>
          </div>
        </div>
      )}
    </div>
  );

  const PregnancyTab = () => {
    const [trimester, setTrimester] = useState('1');
    const [childAge, setChildAge] = useState('');

    const trimesterInfo = {
      '1': {
        title: 'First Trimester (Weeks 1-13)',
        dentalChanges: 'Hormonal changes may cause pregnancy gingivitis. Morning sickness can expose teeth to stomach acid.',
        tips: [
          'Schedule dental checkup and cleaning',
          'Rinse mouth with water or fluoride mouthwash after vomiting',
          'Wait 30 minutes before brushing after vomiting',
          'Use soft-bristled toothbrush',
          'Inform dentist you\'re pregnant'
        ],
        dietAdvice: [
          'Calcium-rich foods (milk, yogurt, cheese)',
          'Foods high in vitamin D',
          'Limit sugary snacks',
          'Stay hydrated'
        ]
      },
      '2': {
        title: 'Second Trimester (Weeks 14-27)',
        dentalChanges: 'Best time for dental procedures if needed. Gums may bleed more easily.',
        tips: [
          'Ideal time for dental treatments',
          'Continue thorough brushing and flossing',
          'Watch for pregnancy tumors (benign gum growths)',
          'Use antimicrobial mouthwash if recommended',
          'Maintain regular dental visits'
        ],
        dietAdvice: [
          'Increase protein intake',
          'Continue calcium and vitamin D',
          'Eat crunchy fruits and vegetables',
          'Limit acidic foods if sensitivity develops'
        ]
      },
      '3': {
        title: 'Third Trimester (Weeks 28-40)',
        dentalChanges: 'Lying back may be uncomfortable. Continue managing gum inflammation.',
        tips: [
          'Postpone non-urgent dental work until after delivery',
          'Use pillows for comfort during dental visits',
          'Continue excellent oral hygiene',
          'Prepare for postpartum dental visit',
          'Stock up on dental supplies for after baby arrives'
        ],
        dietAdvice: [
          'Maintain balanced diet',
          'Small frequent meals to avoid acid reflux',
          'Continue calcium-rich foods',
          'Prepare freezer meals for postpartum'
        ]
      }
    };

    const childDevelopmentStages = [
      {
        age: '0-6 months',
        title: 'Newborn Stage',
        development: 'Teeth developing inside gums. No visible teeth yet.',
        care: [
          'Wipe gums with clean, damp cloth after feeding',
          'Avoid putting baby to bed with bottle',
          'No dental visit needed yet',
          'Watch for signs of teething (drooling, fussiness)'
        ]
      },
      {
        age: '6-12 months',
        title: 'First Teeth',
        development: 'Lower central incisors usually appear first (around 6 months).',
        care: [
          'Begin brushing with tiny smear of fluoride toothpaste',
          'Use soft infant toothbrush',
          'Schedule first dental visit by first birthday',
          'Avoid sugary foods and drinks',
          'Wean from nighttime bottle feeding'
        ]
      },
      {
        age: '1-3 years',
        title: 'Toddler Teeth',
        development: 'Most baby teeth emerge. By age 3, all 20 primary teeth should be present.',
        care: [
          'Brush twice daily with rice-grain sized fluoride toothpaste',
          'Start dental visits every 6 months',
          'Avoid sippy cups with sugary drinks',
          'Teach child to spit out toothpaste',
          'Watch for cavities (white spots, brown stains)'
        ]
      },
      {
        age: '3-6 years',
        title: 'Preschool Years',
        development: 'Primary teeth fully developed. Permanent teeth developing in jaw.',
        care: [
          'Increase to pea-sized fluoride toothpaste',
          'Begin teaching proper brushing technique',
          'Consider dental sealants',
          'Limit sugary snacks and drinks',
          'Regular dental checkups'
        ]
      },
      {
        age: '6-12 years',
        title: 'Mixed Dentition',
        development: 'Baby teeth fall out, permanent teeth emerge. First molars appear around age 6.',
        care: [
          'Supervise brushing until age 8',
          'Flossing becomes important',
          'Dental sealants on permanent molars',
          'Monitor for crowding or alignment issues',
          'Consider orthodontic evaluation'
        ]
      },
      {
        age: '13+ years',
        title: 'Teenage Years',
        development: 'All permanent teeth except wisdom teeth. Wisdom teeth may emerge 17-25 years.',
        care: [
          'Maintain independent oral hygiene',
          'Regular orthodontic care if needed',
          'Watch for wisdom teeth issues',
          'Emphasize importance during hormonal changes',
          'Avoid piercings that damage teeth'
        ]
      }
    ];

    return (
      <div className="space-y-6 pb-20">
        <div className={`${currentTheme.primary} text-white p-6 rounded-lg`}>
          <h2 className="text-2xl font-bold mb-2 flex items-center gap-2">
            <Baby className="w-6 h-6" />
            Pregnancy & Child Dental Care
          </h2>
          <p className="text-sm opacity-90">Complete guide from pregnancy through childhood</p>
        </div>

        {/* Pregnancy Section */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
          <h3 className="font-bold mb-4">Pregnancy Dental Care</h3>
          <div className="mb-4">
            <label className="block font-medium mb-2">Select Trimester</label>
            <select
              value={trimester}
              onChange={(e) => setTrimester(e.target.value)}
              className="w-full p-3 border rounded-lg dark:bg-gray-700 dark:border-gray-600"
            >
              <option value="1">First Trimester</option>
              <option value="2">Second Trimester</option>
              <option value="3">Third Trimester</option>
            </select>
          </div>

          <div className="space-y-4">
            <div>
              <h4 className="font-bold text-lg mb-2">{trimesterInfo[trimester].title}</h4>
              <p className="text-sm mb-3">{trimesterInfo[trimester].dentalChanges}</p>
            </div>

            <div className="p-4 bg-blue-50 dark:bg-gray-700 rounded-lg">
              <h5 className="font-bold mb-2">Dental Care Tips</h5>
              <ul className="space-y-1">
                {trimesterInfo[trimester].tips.map((tip, idx) => (
                  <li key={idx} className="text-sm flex gap-2">
                    <CheckCircle className="w-4 h-4 mt-0.5 flex-shrink-0 text-green-600" />
                    {tip}
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-4 bg-green-50 dark:bg-gray-700 rounded-lg">
              <h5 className="font-bold mb-2">Diet Recommendations</h5>
              <ul className="space-y-1">
                {trimesterInfo[trimester].dietAdvice.map((advice, idx) => (
                  <li key={idx} className="text-sm flex gap-2">
                    <Heart className="w-4 h-4 mt-0.5 flex-shrink-0 text-red-500" />
                    {advice}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Child Development Section */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
          <h3 className="font-bold mb-4">Child Dental Development Tracker</h3>
          <div className="mb-4">
            <label className="block font-medium mb-2">Select Child's Age Range</label>
            <select
              value={childAge}
              onChange={(e) => setChildAge(e.target.value)}
              className="w-full p-3 border rounded-lg dark:bg-gray-700 dark:border-gray-600"
            >
              <option value="">Choose age range</option>
              {childDevelopmentStages.map((stage, idx) => (
                <option key={idx} value={idx}>{stage.age}</option>
              ))}
            </select>
          </div>

          {childAge !== '' && (
            <div className="space-y-4">
              <div>
                <h4 className="font-bold text-lg mb-2">{childDevelopmentStages[childAge].title}</h4>
                <p className="text-sm p-3 bg-purple-50 dark:bg-gray-700 rounded-lg mb-3">
                  <strong>Development: </strong>{childDevelopmentStages[childAge].development}
                </p>
              </div>

              <div className="p-4 bg-blue-50 dark:bg-gray-700 rounded-lg">
                <h5 className="font-bold mb-2">Care Guidelines</h5>
                <ul className="space-y-2">
                  {childDevelopmentStages[childAge].care.map((item, idx) => (
                    <li key={idx} className="text-sm flex gap-2">
                      <CheckCircle className="w-4 h-4 mt-0.5 flex-shrink-0 text-green-600" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>

        {/* General Info */}
        <div className="bg-yellow-50 dark:bg-yellow-900 p-6 rounded-lg">
          <h3 className="font-bold mb-2">Important Reminders</h3>
          <ul className="text-sm space-y-2">
            <li>• First dental visit should occur by baby's first birthday</li>
            <li>• Primary teeth are important placeholders for permanent teeth</li>
            <li>• Never put baby to bed with bottle containing anything but water</li>
            <li>• Lead by example - let children see you practicing good oral hygiene</li>
            <li>• Make dental care fun with songs, games, and positive reinforcement</li>
          </ul>
        </div>
      </div>
    );
  };

  const LifestyleTab = () => (
    <div className="space-y-6 pb-20">
      <div className={`${currentTheme.primary} text-white p-6 rounded-lg`}>
        <h2 className="text-2xl font-bold mb-2">Lifestyle & Oral Health</h2>
        <p className="text-sm opacity-90">How your daily choices affect your teeth</p>
      </div>

      {/* Diet Section */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
        <h3 className="font-bold mb-4">Diet & Nutrition</h3>
        
        <div className="mb-6">
          <h4 className="font-bold text-green-600 dark:text-green-400 mb-3">✓ Foods Good for Teeth</h4>
          <div className="grid grid-cols-1 gap-3">
            <div className="p-3 bg-green-50 dark:bg-gray-700 rounded-lg">
              <h5 className="font-bold text-sm">Dairy Products</h5>
              <p className="text-sm">Milk, cheese, yogurt - High in calcium and phosphates, strengthen enamel</p>
            </div>
            <div className="p-3 bg-green-50 dark:bg-gray-700 rounded-lg">
              <h5 className="font-bold text-sm">Crunchy Fruits & Vegetables</h5>
              <p className="text-sm">Apples, carrots, celery - Natural teeth cleaners, stimulate saliva production</p>
            </div>
            <div className="p-3 bg-green-50 dark:bg-gray-700 rounded-lg">
              <h5 className="font-bold text-sm">Nuts & Seeds</h5>
              <p className="text-sm">Almonds, sesame seeds - Provide calcium, reduce bacteria</p>
            </div>
            <div className="p-3 bg-green-50 dark:bg-gray-700 rounded-lg">
              <h5 className="font-bold text-sm">Leafy Greens</h5>
              <p className="text-sm">Spinach, kale - High in calcium and folic acid</p>
            </div>
            <div className="p-3 bg-green-50 dark:bg-gray-700 rounded-lg">
              <h5 className="font-bold text-sm">Water</h5>
              <p className="text-sm">Especially fluoridated water - Washes away food particles, strengthens enamel</p>
            </div>
          </div>
        </div>

        <div>
          <h4 className="font-bold text-red-600 dark:text-red-400 mb-3">✗ Foods to Limit or Avoid</h4>
          <div className="grid grid-cols-1 gap-3">
            <div className="p-3 bg-red-50 dark:bg-gray-700 rounded-lg">
              <h5 className="font-bold text-sm">Sugary Foods & Drinks</h5>
              <p className="text-sm">Candy, soda, juice - Feed bacteria, cause cavities</p>
              <p className="text-sm mt-1"><strong>If consumed:</strong> Rinse mouth, brush after 30 minutes</p>
            </div>
            <div className="p-3 bg-red-50 dark:bg-gray-700 rounded-lg">
              <h5 className="font-bold text-sm">Acidic Foods</h5>
              <p className="text-sm">Citrus, tomatoes, pickles - Erode enamel</p>
              <p className="text-sm mt-1"><strong>Management:</strong> Eat with meals, drink water after</p>
            </div>
            <div className="p-3 bg-red-50 dark:bg-gray-700 rounded-lg">
              <h5 className="font-bold text-sm">Sticky Foods</h5>
              <p className="text-sm">Dried fruits, caramel, gummy candy - Cling to teeth longer</p>
              <p className="text-sm mt-1"><strong>Management:</strong> Brush and floss immediately after</p>
            </div>
            <div className="p-3 bg-red-50 dark:bg-gray-700 rounded-lg">
              <h5 className="font-bold text-sm">Hard Foods</h5>
              <p className="text-sm">Ice, hard candy, popcorn kernels - Can crack teeth</p>
              <p className="text-sm mt-1"><strong>Management:</strong> Avoid chewing, let candy dissolve</p>
            </div>
            <div className="p-3 bg-red-50 dark:bg-gray-700 rounded-lg">
              <h5 className="font-bold text-sm">Staining Beverages</h5>
              <p className="text-sm">Coffee, tea, red wine - Discolor teeth</p>
              <p className="text-sm mt-1"><strong>Management:</strong> Use straw, rinse with water, brush regularly</p>
            </div>
          </div>
        </div>
      </div>

      {/* Bad Habits Section */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
        <h3 className="font-bold mb-4">Harmful Habits to Avoid</h3>
        
        <div className="space-y-4">
          <div className="p-4 bg-red-50 dark:bg-gray-700 rounded-lg border-l-4 border-red-500">
            <h4 className="font-bold text-red-600 dark:text-red-400 mb-2">Smoking & Tobacco Use</h4>
            <p className="text-sm mb-2"><strong>Effects:</strong></p>
            <ul className="text-sm space-y-1 mb-3">
              <li>• Increases gum disease risk by 2-3 times</li>
              <li>• Slows healing after dental procedures</li>
              <li>• Causes bad breath and yellow teeth</li>
              <li>• Greatly increases oral cancer risk</li>
              <li>• Reduces dental implant success rate</li>
            </ul>
            <p className="text-sm font-bold">Recommendation: QUIT IMMEDIATELY</p>
            <p className="text-sm">Seek help from healthcare provider, consider nicotine replacement therapy</p>
          </div>

          <div className="p-4 bg-orange-50 dark:bg-gray-700 rounded-lg border-l-4 border-orange-500">
            <h4 className="font-bold mb-2">Nail Biting</h4>
            <p className="text-sm">Can chip teeth, cause jaw problems, transfer bacteria to mouth</p>
            <p className="text-sm mt-1"><strong>Solution:</strong> Keep nails trimmed, use bitter nail polish, manage stress</p>
          </div>

          <div className="p-4 bg-orange-50 dark:bg-gray-700 rounded-lg border-l-4 border-orange-500">
            <h4 className="font-bold mb-2">Teeth Grinding (Bruxism)</h4>
            <p className="text-sm">Wears down teeth, causes jaw pain and headaches</p>
            <p className="text-sm mt-1"><strong>Solution:</strong> Wear nightguard, reduce stress, avoid caffeine</p>
          </div>

          <div className="p-4 bg-orange-50 dark:bg-gray-700 rounded-lg border-l-4 border-orange-500">
            <h4 className="font-bold mb-2">Using Teeth as Tools</h4>
            <p className="text-sm">Opening packages, bottles, or tags with teeth can cause chips and cracks</p>
            <p className="text-sm mt-1"><strong>Solution:</strong> Use proper tools - scissors, bottle openers</p>
          </div>

          <div className="p-4 bg-orange-50 dark:bg-gray-700 rounded-lg border-l-4 border-orange-500">
            <h4 className="font-bold mb-2">Brushing Too Hard</h4>
            <p className="text-sm">Damages enamel and gums, causes recession</p>
            <p className="text-sm mt-1"><strong>Solution:</strong> Use soft-bristled brush, gentle circular motions</p>
          </div>
        </div>
      </div>

      {/* Age-Specific Challenges */}
      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
        <h3 className="font-bold mb-4">Dental Challenges by Life Stage</h3>
        
        <div className="space-y-3">
          <details className="p-4 bg-gray-100 dark:bg-gray-700 rounded-lg">
            <summary className="font-bold cursor-pointer">Infants & Toddlers (0-3 years)</summary>
            <div className="mt-3 text-sm space-y-2">
              <p><strong>Challenges:</strong> Teething pain, bottle tooth decay, thumb sucking</p>
              <p><strong>Prevention:</strong> Wipe gums, avoid bottle in bed, limit juice, start dental visits early</p>
            </div>
          </details>

          <details className="p-4 bg-gray-100 dark:bg-gray-700 rounded-lg">
            <summary className="font-bold cursor-pointer">Children (3-12 years)</summary>
            <div className="mt-3 text-sm space-y-2">
              <p><strong>Challenges:</strong> Cavities, misalignment, sports injuries, tooth loss</p>
              <p><strong>Prevention:</strong> Sealants, fluoride, mouthguards, regular checkups, proper brushing supervision</p>
            </div>
          </details>

          <details className="p-4 bg-gray-100 dark:bg-gray-700 rounded-lg">
            <summary className="font-bold cursor-pointer">Teenagers (13-19 years)</summary>
            <div className="mt-3 text-sm space-y-2">
              <p><strong>Challenges:</strong> Wisdom teeth, orthodontics, hormonal gum changes, piercings</p>
              <p><strong>Prevention:</strong> Monitor wisdom teeth, maintain braces care, avoid oral piercings</p>
            </div>
          </details>

          <details className="p-4 bg-gray-100 dark:bg-gray-700 rounded-lg">
            <summary className="font-bold cursor-pointer">Adults (20-64 years)</summary>
            <div className="mt-3 text-sm space-y-2">
              <p><strong>Challenges:</strong> Gum disease, tooth wear, sensitivity, grinding</p>
              <p><strong>Prevention:</strong> Regular professional cleanings, address grinding, manage stress</p>
            </div>
          </details>

          <details className="p-4 bg-gray-100 dark:bg-gray-700 rounded-lg">
            <summary className="font-bold cursor-pointer">Seniors (65+ years)</summary>
            <div className="mt-3 text-sm space-y-2">
              <p><strong>Challenges:</strong> Dry mouth, root decay, tooth loss, medication effects</p>
              <p><strong>Prevention:</strong> Stay hydrated, fluoride treatments, denture care, manage medications</p>
            </div>
          </details>
        </div>
      </div>
    </div>
  );

  const AppointmentsTab = () => {
    const [newAppt, setNewAppt] = useState({ date: '', type: '', notes: '' });

    const addAppointment = () => {
      if (newAppt.date && newAppt.type) {
        setAppointments([...appointments, { ...newAppt, id: Date.now() }]);
        setNewAppt({ date: '', type: '', notes: '' });
      }
    };

    return (
      <div className="space-y-6 pb-20">
        <div className={`${currentTheme.primary} text-white p-6 rounded-lg`}>
          <h2 className="text-2xl font-bold mb-2 flex items-center gap-2">
            <Calendar className="w-6 h-6" />
            Appointments & Reminders
          </h2>
          <p className="text-sm opacity-90">Track your dental visits</p>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
          <h3 className="font-bold mb-4">Add New Appointment</h3>
          <div className="space-y-3">
            <div>
              <label className="block font-medium mb-2 text-sm">Date</label>
              <input
                type="date"
                value={newAppt.date}
                onChange={(e) => setNewAppt({...newAppt, date: e.target.value})}
                className="w-full p-3 border rounded-lg dark:bg-gray-700 dark:border-gray-600"
              />
            </div>
            <div>
              <label className="block font-medium mb-2 text-sm">Appointment Type</label>
              <select
                value={newAppt.type}
                onChange={(e) => setNewAppt({...newAppt, type: e.target.value})}
                className="w-full p-3 border rounded-lg dark:bg-gray-700 dark:border-gray-600"
              >
                <option value="">Select type</option>
                <option value="checkup">Regular Checkup</option>
                <option value="cleaning">Professional Cleaning</option>
                <option value="filling">Filling</option>
                <option value="crown">Crown</option>
                <option value="root-canal">Root Canal</option>
                <option value="extraction">Extraction</option>
                <option value="orthodontics">Orthodontics</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div>
              <label className="block font-medium mb-2 text-sm">Notes</label>
              <textarea
                value={newAppt.notes}
                onChange={(e) => setNewAppt({...newAppt, notes: e.target.value})}
                className="w-full p-3 border rounded-lg dark:bg-gray-700 dark:border-gray-600"
                rows="3"
                placeholder="Any special notes..."
              />
            </div>
            <button
              onClick={addAppointment}
              className={`w-full ${currentTheme.primary} ${currentTheme.hover} text-white py-3 rounded-lg font-medium`}
            >
              Add Appointment
            </button>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
          <h3 className="font-bold mb-4">Upcoming Appointments</h3>
          {appointments.length === 0 ? (
            <p className="text-gray-500 text-center py-8">No appointments scheduled</p>
          ) : (
            <div className="space-y-3">
              {appointments.sort((a, b) => new Date(a.date) - new Date(b.date)).map(appt => (
                <div key={appt.id} className="p-4 bg-gray-100 dark:bg-gray-700 rounded-lg">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="font-bold">{appt.type}</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {new Date(appt.date).toLocaleDateString('en-US', { 
                          weekday: 'long', 
                          year: 'numeric', 
                          month: 'long', 
                          day: 'numeric' 
                        })}
                      </p>
                    </div>
                    <button
                      onClick={() => setAppointments(appointments.filter(a => a.id !== appt.id))}
                      className="text-red-500 hover:text-red-700"
                    >
                      Delete
                    </button>
                  </div>
                  {appt.notes && <p className="text-sm mt-2">{appt.notes}</p>}
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-blue-50 dark:bg-gray-700 p-6 rounded-lg">
          <h3 className="font-bold mb-3">Recommended Checkup Schedule</h3>
          <ul className="text-sm space-y-2">
            <li>• <strong>General patients:</strong> Every 6 months</li>
            <li>• <strong>High cavity risk:</strong> Every 3-4 months</li>
            <li>• <strong>Gum disease:</strong> Every 3-4 months</li>
            <li>• <strong>Diabetics:</strong> Every 3-4 months</li>
            <li>• <strong>Smokers:</strong> Every 3-4 months</li>
            <li>• <strong>Pregnant:</strong> Once per trimester</li>
          </ul>
        </div>
      </div>
    );
  };

  return (
    <div className={`min-h-screen ${darkMode ? 'dark bg-gray-900 text-white' : 'bg-gray-50'}`}>
      <div className="max-w-4xl mx-auto p-4">
        {/* Main Content */}
        {currentTab === 'home' && <HomeTab />}
        {currentTab === 'learn' && <LearnTab />}
        {currentTab === 'profile' && <ProfileTab />}
        {currentTab === 'pregnancy' && <PregnancyTab />}
        {currentTab === 'lifestyle' && <LifestyleTab />}
        {currentTab === 'appointments' && <AppointmentsTab />}

        {/* Bottom Navigation */}
        <div className="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-800 border-t dark:border-gray-700 shadow-lg">
          <div className="max-w-4xl mx-auto flex justify-around items-center py-3">
            <button
              onClick={() => setCurrentTab('home')}
              className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg ${
                currentTab === 'home' ? currentTheme.text : 'text-gray-500'
              }`}
            >
              <Home className="w-6 h-6" />
              <span className="text-xs font-medium">Home</span>
            </button>
            <button
              onClick={() => setCurrentTab('learn')}
              className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg ${
                currentTab === 'learn' ? currentTheme.text : 'text-gray-500'
              }`}
            >
              <BookOpen className="w-6 h-6" />
              <span className="text-xs font-medium">Learn</span>
            </button>
            <button
              onClick={() => setCurrentTab('pregnancy')}
              className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg ${
                currentTab === 'pregnancy' ? currentTheme.text : 'text-gray-500'
              }`}
            >
              <Baby className="w-6 h-6" />
              <span className="text-xs font-medium">Family</span>
            </button>
            <button
              onClick={() => setCurrentTab('lifestyle')}
              className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg ${
                currentTab === 'lifestyle' ? currentTheme.text : 'text-gray-500'
              }`}
            >
              <Smile className="w-6 h-6" />
              <span className="text-xs font-medium">Lifestyle</span>
            </button>
            <button
              onClick={() => setCurrentTab('appointments')}
              className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg ${
                currentTab === 'appointments' ? currentTheme.text : 'text-gray-500'
              }`}
            >
              <Calendar className="w-6 h-6" />
              <span className="text-xs font-medium">Appointments</span>
            </button>
            <button
              onClick={() => setCurrentTab('profile')}
              className={`flex flex-col items-center gap-1 px-4 py-2 rounded-lg ${
                currentTab === 'profile' ? currentTheme.text : 'text-gray-500'
              }`}
            >
              <Settings className="w-6 h-6" />
              <span className="text-xs font-medium">Profile</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DentalApp;

/* =========================================================
   ADDED FEATURES (NON-REFACTOR, ADDITIVE ONLY)
   ========================================================= */

/* --- Dark mode text color helper --- */
export const getTextColorClass = (isDarkMode: boolean) =>
  isDarkMode ? "text-white" : "text-gray-900";

/* --- Weekly view helper --- */
export const WEEK_DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

/* --- Appointment reminder utilities (in-app only) --- */
export function getDaysUntil(date: Date) {
  const today = new Date();
  return Math.ceil((date.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
}

/* --- Profile-based brushing tips --- */
export function getBrushingTips(profile: any) {
  if (!profile?.age) return [];
  if (profile.age >= 18) {
    return [
      "Brush twice daily for two minutes using fluoride toothpaste.",
      "Use gentle circular motions and replace your toothbrush every 3 months."
    ];
  }
  if (profile.age < 12) {
    return [
      "Brush with adult supervision using a pea-sized amount of toothpaste.",
      "Make brushing fun and consistent, twice a day."
    ];
  }
  return [
    "Brush twice daily and start taking responsibility for your routine.",
    "Focus on proper technique and consistency."
  ];
}

/* --- Daily brushing reminder logic --- */
export function shouldSendExtraReminder(profile: any) {
  return Boolean(profile?.hasDentalCondition);
}


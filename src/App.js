import React, { useState, useEffect, useCallback } from 'react';

// --- SVG Icons ---
const BookOpenIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 mb-2 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>;
const ChartBarIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 mb-2 text-purple-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>;
const SparklesIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2 inline-block" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.293 2.293a1 1 0 010 1.414L10 16l-4 4 4-4 3.293-3.293a1 1 0 011.414 0l2.293 2.293m-3.828-3.828a1 1 0 010 1.414L10 16l-4 4 4-4 3.293-3.293a1 1 0 011.414 0l2.293 2.293" /></svg>;
const AcademicCapIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 mb-2 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M12 14l9-5-9-5-9 5 9 5z" /><path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0112 20.055a11.952 11.952 0 01-6.824-5.998 12.078 12.078 0 01.665-6.479L12 14z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0112 20.055a11.952 11.952 0 01-6.824-5.998 12.078 12.078 0 01.665-6.479L12 14z" /></svg>;
const BookmarkIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1 inline-block" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" /></svg>;
const NotesIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2 inline-block" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>;


// Main App Component
const App = () => {
  const [page, setPage] = useState('home');
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [userAnswers, setUserAnswers] = useState({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [apiKey, setApiKey] = useState('AIzaSyD1wrdRsp3LquDO0NQQhLvqg8Od12DovY0');
  const [courseFilter, setCourseFilter] = useState('all');
  const [markedForReview, setMarkedForReview] = useState([]);

  // AI Analysis State
  const [aiAnalysis, setAiAnalysis] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  
  const examFormats = {
      'iit_jee': { questions: 30, duration: 180 },
      'neet': { questions: 180, duration: 180 },
      'upsc': { questions: 100, duration: 120 },
      'cbse_10': { questions: 40, duration: 180 },
      'cbse_9': { questions: 40, duration: 180 },
      'cbse_8': { questions: 30, duration: 150 },
      'cbse_7': { questions: 30, duration: 150 },
      'cbse_6': { questions: 30, duration: 150 },
      'cbse_5': { questions: 25, duration: 120 },
      'cbse_4': { questions: 25, duration: 120 },
      'cbse_3': { questions: 20, duration: 90 },
      'cbse_2': { questions: 20, duration: 90 },
      'cbse_1': { questions: 20, duration: 90 },
      'default': { questions: 30, duration: 30 }
  };

  const courses = {
    competitive: [
        { id: 'iit_jee', name: 'IIT-JEE', subjects: ['Physics', 'Chemistry', 'Mathematics']},
        { id: 'neet', name: 'NEET', subjects: ['Physics', 'Chemistry', 'Biology']},
        { id: 'upsc', name: 'UPSC Civil Services', subjects: ['History', 'Geography', 'Polity', 'Economy']},
    ],
    seniorSecondary: {
        'Class 12': {
            'Science': ['Physics', 'Chemistry', 'Biology', 'Maths', 'English', 'Computer Science'],
            'Commerce': ['Accountancy', 'Business Studies', 'Economics', 'Maths', 'English'],
            'Arts': ['History', 'Political Science', 'Psychology', 'Sociology', 'English', 'Geography']
        },
        'Class 11': {
            'Science': ['Physics', 'Chemistry', 'Biology', 'Maths', 'English', 'Computer Science'],
            'Commerce': ['Accountancy', 'Business Studies', 'Economics', 'Maths', 'English'],
            'Arts': ['History', 'Political Science', 'Psychology', 'Sociology', 'English', 'Geography']
        }
    },
    school: [
        { id: 'cbse_10', name: 'CBSE Class 10', subjects: ['Science', 'Maths', 'Social Science', 'English', 'Hindi'] },
        { id: 'cbse_9', name: 'CBSE Class 9', subjects: ['Science', 'Maths', 'Social Science', 'English', 'Hindi'] },
        { id: 'cbse_8', name: 'CBSE Class 8', subjects: ['Science', 'Maths', 'Social Science', 'English', 'Hindi'] },
        { id: 'cbse_7', name: 'CBSE Class 7', subjects: ['Science', 'Maths', 'Social Science', 'English', 'Hindi'] },
        { id: 'cbse_6', name: 'CBSE Class 6', subjects: ['Science', 'Maths', 'Social Science', 'English', 'Hindi'] },
        { id: 'cbse_5', name: 'CBSE Class 5', subjects: ['EVS', 'Maths', 'English', 'Hindi'] },
        { id: 'cbse_4', name: 'CBSE Class 4', subjects: ['EVS', 'Maths', 'English', 'Hindi'] },
        { id: 'cbse_3', name: 'CBSE Class 3', subjects: ['EVS', 'Maths', 'English', 'Hindi'] },
        { id: 'cbse_2', name: 'CBSE Class 2', subjects: ['Maths', 'English', 'Hindi'] },
        { id: 'cbse_1', name: 'CBSE Class 1', subjects: ['Maths', 'English', 'Hindi'] },
    ]
  };

  const allCoursesForDropdown = [
      ...courses.competitive.flatMap(c => c.subjects.map(s => ({ id: `${c.id}_${s.toLowerCase()}`, name: `${c.name} - ${s}` }))),
      ...Object.keys(courses.seniorSecondary).flatMap(grade => 
          Object.keys(courses.seniorSecondary[grade]).flatMap(stream => 
              courses.seniorSecondary[grade][stream].map(subject => ({
                  id: `cbse_${grade.split(' ')[1]}_${stream.toLowerCase()}_${subject.toLowerCase().replace(' ', '')}`,
                  name: `${grade} ${stream} - ${subject}`
              }))
          )
      ),
      ...courses.school.flatMap(c => c.subjects.map(s => ({ id: `${c.id}_${s.toLowerCase()}`, name: `${c.name} - ${s}` })))
  ];

  const handleStartTest = (course, questionsToAttempt = null) => {
    const baseCourseId = course.id.split('_').slice(0, 2).join('_');
    const format = examFormats[baseCourseId] || examFormats['default'];
    const courseWithFormat = {...course, ...format};
    setSelectedCourse(courseWithFormat);
    setQuestions(questionsToAttempt || []);
    setPage('test');
    setAiAnalysis('');
    setMarkedForReview([]);
    setUserAnswers({});
  };

  const handleGoHome = () => {
    setPage('home');
    setSelectedCourse(null);
    setQuestions([]);
    setUserAnswers({});
    setError(null);
  };

  const handleShowCourses = (filter = 'all') => {
      setCourseFilter(filter);
      setPage('courses');
  }

  const handleShowNotes = () => setPage('notes');
  const handleShowRoadmaps = () => setPage('roadmaps');
  const handleShowStudyGuides = () => setPage('studyGuides');

  const handleSubmission = (answers) => {
    setUserAnswers(answers);
    setPage('results');
  };
  
  const handleReattemptWrong = () => {
      const wrongQuestions = questions.filter((q, index) => userAnswers[index] !== q.answer);
      if(wrongQuestions.length > 0) {
          handleStartTest(selectedCourse, wrongQuestions);
      }
  };

  const generateQuestions = useCallback(async () => {
    if (!selectedCourse) return;
    setLoading(true);
    setError(null);
    const prompt = `Generate ${selectedCourse.questions} multiple choice questions for a mock test on ${selectedCourse.name}. Each question should have 4 options and a correct answer. Format the output as a JSON array of objects, where each object has "question", "options" (an array of 4 strings), and "answer" (the correct option string). Ensure the output is only the raw JSON array.`;
    try {
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${apiKey}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { responseMimeType: "application/json" }
        }),
      });
      if (!response.ok) throw new Error('Failed to fetch questions.');
      const data = await response.json();
      if (!data.candidates?.[0]?.content?.parts?.[0]?.text) throw new Error("Invalid response structure from API.");
      const text = data.candidates[0].content.parts[0].text;
      const jsonText = text.replace(/```json/g, '').replace(/```/g, '').trim();
      setQuestions(JSON.parse(jsonText));
    } catch (e) {
      console.error(e);
      setError('An error occurred while generating questions. Please try again later.');
    } finally {
      setLoading(false);
    }
  }, [selectedCourse, apiKey]);

  const handleGetAIAnalysis = useCallback(async () => {
    setIsAnalyzing(true);
    setAiAnalysis('');
    const answeredQuestions = questions.map((q, index) => ({
        question: q.question,
        correctAnswer: q.answer,
        userAnswer: userAnswers[index] || 'Not Answered'
    }));
    const prompt = `A student has just completed a mock test. Here are the questions they answered incorrectly or did not answer: ${JSON.stringify(answeredQuestions.filter(q => q.userAnswer !== q.correctAnswer))}. Based on these results, provide a concise performance analysis. Identify potential weak areas (e.g., specific topics, types of questions) and offer 2-3 actionable tips for improvement. Format the response in simple markdown.`;
    try {
         const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${apiKey}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }),
        });
        if (!response.ok) throw new Error('Failed to get AI analysis.');
        const data = await response.json();
        const analysisText = data.candidates?.[0]?.content?.parts?.[0]?.text;
        setAiAnalysis(analysisText || "Could not generate analysis.");
    } catch (e) {
        console.error(e);
        setAiAnalysis("Sorry, an error occurred while generating your analysis.");
    } finally {
        setIsAnalyzing(false);
    }
  }, [questions, userAnswers, apiKey]);

  useEffect(() => {
    if (page === 'test' && selectedCourse && questions.length === 0) {
      generateQuestions();
    }
  }, [page, selectedCourse, questions, generateQuestions]);
  
  useEffect(() => {
    const handleBeforeUnload = (e) => {
      if (page === 'test' && questions.length > 0 && !loading) {
        e.preventDefault();
        e.returnValue = '';
      }
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [page, questions, loading]);

  useEffect(() => {
    // Dynamically load jspdf and jspdf-autotable from CDN
    const script1 = document.createElement('script');
    script1.src = 'https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js';
    script1.async = true;
    document.head.appendChild(script1);

    const script2 = document.createElement('script');
    script2.src = 'https://cdnjs.cloudflare.com/ajax/libs/jspdf-autotable/3.5.23/jspdf.plugin.autotable.min.js';
    script2.async = true;

    // Ensure jspdf loads before jspdf-autotable
    script1.onload = () => {
        document.head.appendChild(script2);
    };

    return () => {
      if (script1.parentNode) document.head.removeChild(script1);
      if (script2.parentNode) document.head.removeChild(script2);
    };
  }, []);

  const renderPage = () => {
    switch (page) {
      case 'home':
        return <HomePage onShowCourses={handleShowCourses} onStartTest={handleStartTest} allCourses={allCoursesForDropdown} />;
      case 'courses':
        return <CoursesPage courses={courses} onStartTest={handleStartTest} onGoHome={handleGoHome} filter={courseFilter} />;
      case 'notes':
        return <NotesPage onGoHome={handleGoHome} courses={courses} apiKey={apiKey} />;
      case 'roadmaps':
        return <RoadmapsPage onGoHome={handleGoHome} />;
      case 'studyGuides':
        return <StudyGuidesPage onGoHome={handleGoHome} />;
      case 'test':
        return <TestPage questions={questions} loading={loading} error={error} onSubmit={handleSubmission} course={selectedCourse} markedForReview={markedForReview} setMarkedForReview={setMarkedForReview} userAnswers={userAnswers} setUserAnswers={setUserAnswers} />;
      case 'results':
        return <ResultsPage questions={questions} userAnswers={userAnswers} onGoHome={handleGoHome} onGetAIAnalysis={handleGetAIAnalysis} aiAnalysis={aiAnalysis} isAnalyzing={isAnalyzing} onReattemptWrong={handleReattemptWrong} courseName={selectedCourse.name} />;
      default:
        return <HomePage onShowCourses={handleShowCourses} onStartTest={handleStartTest} allCourses={allCoursesForDropdown} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <Header onGoHome={handleGoHome} onShowCourses={handleShowCourses} onShowNotes={handleShowNotes} onShowRoadmaps={handleShowRoadmaps} onShowStudyGuides={handleShowStudyGuides} />
      <main className="container mx-auto px-4 py-8">
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
};

// Header Component
const Header = ({ onGoHome, onShowCourses, onShowNotes, onShowRoadmaps, onShowStudyGuides }) => (
  <header className="bg-white shadow-md sticky top-0 z-50">
    <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
      <div className="text-2xl font-bold text-blue-600 cursor-pointer hover:opacity-80 transition-opacity" onClick={onGoHome}>
        Studylabs
      </div>
      <div className="hidden md:flex items-center space-x-6">
        <button onClick={onGoHome} className="text-gray-600 hover:text-blue-600 font-semibold transition-colors">Home</button>
        <button onClick={() => onShowCourses('all')} className="text-gray-600 hover:text-blue-600 font-semibold transition-colors">Courses</button>
        <button onClick={onShowNotes} className="text-gray-600 hover:text-blue-600 font-semibold transition-colors">Notes</button>
        <button onClick={onShowRoadmaps} className="text-gray-600 hover:text-blue-600 font-semibold transition-colors">Roadmaps</button>
        <button onClick={onShowStudyGuides} className="text-gray-600 hover:text-blue-600 font-semibold transition-colors">Study Guides</button>
      </div>
    </nav>
  </header>
);

// Bottom Slider Component
const BottomSlider = ({ onShowCourses }) => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const slides = [
        { image: 'https://placehold.co/1200x400/8B5CF6/FFFFFF?text=AI+Analytics', title: 'Get Smart with AI Analytics', description: 'Understand your strengths and weaknesses with our detailed performance reports.' },
        { image: 'https://placehold.co/1200x400/EC4899/FFFFFF?text=Study+Notes', title: 'AI-Generated Study Notes', description: 'Generate comprehensive notes for any subject on the fly.' },
        { image: 'https://placehold.co/1200x400/F59E0B/FFFFFF?text=Competitive+Exams', title: 'Prepare for Competitive Exams', description: 'Target top scores in IIT-JEE, NEET, and UPSC.', filter: 'competitive' },
        { image: 'https://placehold.co/1200x400/14B8A6/FFFFFF?text=Senior+Secondary', title: 'Master Your Board Exams', description: 'Excel in your Class 11 & 12 subjects with targeted practice.', filter: 'seniorSecondary' },
        { image: 'https://placehold.co/1200x400/06B6D4/FFFFFF?text=School+Curriculum', title: 'Build a Strong Foundation', description: 'Solidify your concepts from Class 1 to 10.', filter: 'school' }
    ];

    useEffect(() => {
        const timer = setTimeout(() => {
            setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
        }, 4000);
        return () => clearTimeout(timer);
    }, [currentSlide, slides.length]);

    return (
        <div className="relative w-full max-w-5xl mx-auto h-64 md:h-80 rounded-lg overflow-hidden shadow-2xl mt-16">
            {slides.map((slide, index) => (
                <div key={index} className={`absolute inset-0 transition-opacity duration-1000 ${index === currentSlide ? 'opacity-100' : 'opacity-0'}`}>
                    <img src={slide.image} alt={slide.title} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-black bg-opacity-60 flex flex-col justify-center items-center text-white p-4 text-center">
                        <h2 className="text-3xl md:text-4xl font-bold mb-2">{slide.title}</h2>
                        <p className="text-lg mb-4 max-w-md">{slide.description}</p>
                        {slide.filter && (
                            <button onClick={() => onShowCourses(slide.filter)} className="bg-white text-purple-600 font-bold py-2 px-6 rounded-full hover:bg-gray-200 transition">
                                View Courses
                            </button>
                        )}
                    </div>
                </div>
            ))}
        </div>
    );
};

// Home Page Component
const HomePage = ({ onShowCourses, onStartTest, allCourses }) => {
    const [selectedCourseId, setSelectedCourseId] = useState('');

    const handleDirectStart = () => {
        const course = allCourses.find(c => c.id === selectedCourseId);
        if(course) {
            onStartTest(course);
        }
    }

    return (
      <div className="text-center py-12">
        <h1 className="text-4xl md:text-6xl font-extrabold text-gray-800 mb-4">Welcome to Studylabs</h1>
        <p className="text-lg md:text-xl text-purple-700 font-semibold mb-10 max-w-2xl mx-auto">Generate your personalized test in 30 seconds!</p>
        
        <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-2xl mb-16">
            <h3 className="text-2xl font-bold text-gray-800 mb-4">Start a Test Now</h3>
            <div className="flex flex-col md:flex-row gap-4">
                <select 
                    value={selectedCourseId}
                    onChange={(e) => setSelectedCourseId(e.target.value)}
                    className="flex-grow p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                    <option value="" disabled>Select a Course</option>
                    {allCourses.map(course => <option key={course.id} value={course.id}>{course.name}</option>)}
                </select>
                <button 
                    onClick={handleDirectStart} 
                    disabled={!selectedCourseId}
                    className="bg-green-500 text-white font-bold py-3 px-8 rounded-lg hover:bg-green-600 transition-all disabled:bg-gray-400"
                >
                    Start Test
                </button>
            </div>
        </div>

        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8 text-left">
            <div onClick={() => onShowCourses('competitive')} className="bg-white p-6 rounded-lg shadow-lg hover:shadow-2xl transition-shadow cursor-pointer flex flex-col items-center text-center">
                <ChartBarIcon />
                <h3 className="text-2xl font-bold text-purple-700">Competitive Exams</h3>
                <p className="text-gray-600 mt-2">IIT-JEE, NEET, UPSC, SSC & more. Aim for the top.</p>
            </div>
            <div onClick={() => onShowCourses('seniorSecondary')} className="bg-white p-6 rounded-lg shadow-lg hover:shadow-2xl transition-shadow cursor-pointer flex flex-col items-center text-center">
                <AcademicCapIcon />
                <h3 className="text-2xl font-bold text-green-700">Classes 11 & 12</h3>
                <p className="text-gray-600 mt-2">Master your Science, Commerce, or Arts stream.</p>
            </div>
            <div onClick={() => onShowCourses('school')} className="bg-white p-6 rounded-lg shadow-lg hover:shadow-2xl transition-shadow cursor-pointer flex flex-col items-center text-center">
                <BookOpenIcon />
                <h3 className="text-2xl font-bold text-blue-700">Classes 1-10</h3>
                <p className="text-gray-600 mt-2">Build a strong foundation, one class at a time.</p>
            </div>
        </div>
        <BottomSlider onShowCourses={onShowCourses} />
      </div>
    );
};

// Subject Card Component
const SubjectCard = ({ courseName, subject, onStartTest, courseId }) => (
    <div className="bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 flex justify-between items-center">
        <span className="font-semibold text-gray-700">{subject}</span>
        <button 
            onClick={() => onStartTest({ id: `${courseId}_${subject.toLowerCase().replace(' ', '')}`, name: `${courseName} - ${subject}` })} 
            className="bg-green-500 text-white font-bold py-1 px-3 rounded-lg hover:bg-green-600 transition"
        >
            Start Test
        </button>
    </div>
);

// Courses Page Component
const CoursesPage = ({ courses, onStartTest, onGoHome, filter }) => (
  <div className="space-y-12">
    {(filter === 'all' || filter === 'competitive') && (
        <div>
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">Competitive Exams</h2>
            <p className="text-center text-gray-500 mb-8">Aim for the top. Practice for your dream career.</p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {courses.competitive.map(course => (
                    <div key={course.id} className="bg-white p-6 rounded-lg shadow-lg">
                        <h3 className="text-xl font-bold text-center text-gray-800 mb-4">{course.name}</h3>
                        <div className="space-y-3">
                            {course.subjects.map(subject => <SubjectCard key={subject} courseName={course.name} subject={subject} onStartTest={onStartTest} courseId={course.id} />)}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )}

    {(filter === 'all' || filter === 'seniorSecondary') && (
        <div>
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">Senior Secondary (Classes 11 & 12)</h2>
            <p className="text-center text-gray-500 mb-8">Master your stream. Build a strong foundation for your future.</p>
            {Object.keys(courses.seniorSecondary).map(grade => (
                <div key={grade} className="mb-8">
                    <h3 className="text-2xl font-semibold text-gray-700 mb-4">{grade}</h3>
                    {Object.keys(courses.seniorSecondary[grade]).map(stream => (
                        <div key={stream} className="mb-6 bg-gray-100 p-4 rounded-lg">
                            <h4 className="text-xl font-bold text-gray-800 mb-3">{stream}</h4>
                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {courses.seniorSecondary[grade][stream].map(subject => {
                                    const courseId = `cbse_${grade.split(' ')[1]}_${stream.toLowerCase()}`;
                                    return <SubjectCard key={subject} courseName={`${grade} ${stream}`} subject={subject} onStartTest={onStartTest} courseId={courseId} />
                                })}
                            </div>
                        </div>
                    ))}
                </div>
            ))}
        </div>
    )}

    {(filter === 'all' || filter === 'school') && (
        <div>
            <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">School Curriculum (Classes 1-10)</h2>
            <p className="text-center text-gray-500 mb-8">Excel in your studies, one class at a time.</p>
            <div className="grid md:grid-cols-1 lg:grid-cols-2 gap-8">
                {courses.school.map(course => (
                     <div key={course.id} className="bg-white p-6 rounded-lg shadow-lg">
                        <h3 className="text-xl font-bold text-center text-gray-800 mb-4">{course.name}</h3>
                        <div className="grid md:grid-cols-2 gap-3">
                            {course.subjects.map(subject => <SubjectCard key={subject} courseName={course.name} subject={subject} onStartTest={onStartTest} courseId={course.id} />)}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )}

    <div className="text-center mt-8">
        <button onClick={onGoHome} className="text-blue-600 hover:underline font-semibold">
          &larr; Back to Home
        </button>
    </div>
  </div>
);

// Notes Page
const NotesPage = ({ onGoHome, courses, apiKey }) => {
    const [category, setCategory] = useState('');
    const [course, setCourse] = useState('');
    const [subject, setSubject] = useState('');
    const [generatedNotes, setGeneratedNotes] = useState('');
    const [isGenerating, setIsGenerating] = useState(false);

    const handleGenerateNotes = useCallback(async () => {
        if (!subject) return;
        setIsGenerating(true);
        setGeneratedNotes('');
        const prompt = `Generate comprehensive, well-structured study notes for ${course} - ${subject}. The notes should be easy to understand, covering key concepts, important definitions, and core principles. Use markdown for formatting, including headings, bold text, and bullet points.`;
        try {
            const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-05-20:generateContent?key=${apiKey}`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }),
            });
            if (!response.ok) throw new Error('Failed to generate notes.');
            const data = await response.json();
            setGeneratedNotes(data.candidates?.[0]?.content?.parts?.[0]?.text || "Could not generate notes.");
        } catch (e) {
            console.error(e);
            setGeneratedNotes("Sorry, an error occurred while generating your notes.");
        } finally {
            setIsGenerating(false);
        }
    }, [subject, course, apiKey]);

    const downloadNotesPDF = () => {
        if (!generatedNotes || typeof window.jspdf === 'undefined' || typeof window.jspdf.jsPDF === 'undefined') {
            alert("Please generate notes first, or wait for the PDF library to load.");
            return;
        }
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();
        doc.text(`Study Notes: ${course} - ${subject}`, 14, 16);
        const splitText = doc.splitTextToSize(generatedNotes.replace(/###|##|#/g, ''), 180);
        doc.text(splitText, 14, 24);
        doc.save(`${course}_${subject}_Notes.pdf`);
    };

    const getCourseOptions = () => {
        if (category === 'competitive') return courses.competitive.map(c => c.name);
        if (category === 'seniorSecondary') return Object.keys(courses.seniorSecondary).flatMap(grade => Object.keys(courses.seniorSecondary[grade]).map(stream => `${grade} ${stream}`));
        if (category === 'school') return courses.school.map(c => c.name);
        return [];
    };

    const getSubjectOptions = () => {
        if (!course) return [];
        if (category === 'competitive') {
            const selected = courses.competitive.find(c => c.name === course);
            return selected ? selected.subjects : [];
        }
        if (category === 'seniorSecondary') {
            const [grade, ...streamParts] = course.split(' ');
            const stream = streamParts.join(' ');
            const gradeKey = `${grade} ${streamParts[0]}`;
            const streamKey = streamParts.slice(1).join(' ');
            return courses.seniorSecondary[gradeKey]?.[streamKey] || [];
        }
        if (category === 'school') {
            const selected = courses.school.find(c => c.name === course);
            return selected ? selected.subjects : [];
        }
        return [];
    };

    return (
        <div className="max-w-4xl mx-auto bg-white p-8 rounded-lg shadow-lg">
            <h1 className="text-3xl font-bold text-center mb-6"><NotesIcon />AI-Powered Study Notes</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <select value={category} onChange={e => { setCategory(e.target.value); setCourse(''); setSubject(''); }} className="p-3 border border-gray-300 rounded-lg">
                    <option value="" disabled>Select Category</option>
                    <option value="competitive">Competitive Exams</option>
                    <option value="seniorSecondary">Senior Secondary (11 & 12)</option>
                    <option value="school">School (1-10)</option>
                </select>
                <select value={course} onChange={e => { setCourse(e.target.value); setSubject(''); }} className="p-3 border border-gray-300 rounded-lg" disabled={!category}>
                    <option value="" disabled>Select Course/Class</option>
                    {getCourseOptions().map(c => <option key={c} value={c}>{c}</option>)}
                </select>
                <select value={subject} onChange={e => setSubject(e.target.value)} className="p-3 border border-gray-300 rounded-lg" disabled={!course}>
                    <option value="" disabled>Select Subject</option>
                    {getSubjectOptions().map(s => <option key={s} value={s}>{s}</option>)}
                </select>
            </div>
            <div className="text-center mb-6">
                 <button onClick={handleGenerateNotes} disabled={!subject || isGenerating} className="bg-blue-500 text-white font-bold py-3 px-8 rounded-lg hover:bg-blue-600 transition-all disabled:bg-gray-400">
                    {isGenerating ? 'Generating...' : 'Generate Notes'}
                </button>
            </div>

            <div className="bg-gray-50 p-6 rounded-lg border min-h-[200px]">
                {isGenerating && <p className="text-center">AI is crafting your notes...</p>}
                {generatedNotes && (
                    <div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: generatedNotes.replace(/\n/g, '<br />') }}></div>
                )}
            </div>
            
            {generatedNotes && (
                <div className="text-center mt-6">
                    <button onClick={downloadNotesPDF} className="bg-gray-700 text-white font-bold py-2 px-6 rounded-lg hover:bg-gray-800">Download Notes (PDF)</button>
                </div>
            )}

            <div className="text-center mt-8">
                <button onClick={onGoHome} className="text-blue-600 hover:underline font-semibold">&larr; Back to Home</button>
            </div>
        </div>
    );
};


// Roadmaps Page
const RoadmapsPage = ({ onGoHome }) => (
    <div className="max-w-4xl mx-auto bg-white p-8 rounded-lg shadow-lg">
        <h1 className="text-3xl font-bold text-center mb-6"><ChartBarIcon />Exam Preparation Roadmaps</h1>
        <div className="space-y-8">
            <div className="p-6 bg-blue-50 rounded-lg border-l-4 border-blue-500">
                <h2 className="text-2xl font-semibold mb-2 text-blue-800">IIT-JEE Roadmap</h2>
                <p className="text-gray-700 mb-4">A 6-month intensive study plan focusing on core concepts, problem-solving, and regular mock tests. This roadmap is designed to build a strong foundation and improve speed and accuracy.</p>
                <blockquote className="border-l-4 border-gray-300 pl-4 italic text-gray-600">"The future belongs to those who believe in the beauty of their dreams." - Eleanor Roosevelt</blockquote>
                <a href="https://www.careers360.com/courses/jee-main-course" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline font-semibold mt-3 inline-block">Read More Strategies &rarr;</a>
            </div>
             <div className="p-6 bg-green-50 rounded-lg border-l-4 border-green-500">
                <h2 className="text-2xl font-semibold mb-2 text-green-800">UPSC Civil Services Roadmap</h2>
                <p className="text-gray-700 mb-4">A comprehensive 12-month plan covering Prelims and Mains. It includes subject-wise breakdown, current affairs strategy, and answer writing practice.</p>
                <blockquote className="border-l-4 border-gray-300 pl-4 italic text-gray-600">"Success is not final, failure is not fatal: it is the courage to continue that counts." - Winston Churchill</blockquote>
                <a href="https://byjus.com/ias/upsc-2025/" target="_blank" rel="noopener noreferrer" className="text-green-600 hover:underline font-semibold mt-3 inline-block">Explore UPSC Insights &rarr;</a>
            </div>
        </div>
        <div className="text-center mt-8">
            <button onClick={onGoHome} className="text-blue-600 hover:underline font-semibold">&larr; Back to Home</button>
        </div>
    </div>
);

// Study Guides Page
const StudyGuidesPage = ({ onGoHome }) => {
    const [activeTab, setActiveTab] = useState('boards');
    
    const studyContent = {
        boards: {
            title: "Ace Your 10th & 12th Board Exams",
            points: [
                "**Master the Syllabus:** Understand the complete syllabus and exam pattern. Don't skip any topic.",
                "**Consistent Revision:** Regular revision is key. Make concise notes for quick review.",
                "**Solve Past Papers:** Practice with previous years' question papers to understand the question patterns and manage time effectively.",
                "**Stay Healthy:** A healthy mind resides in a healthy body. Ensure proper sleep and nutrition."
            ]
        },
        iit_jee: {
            title: "Cracking the IIT-JEE",
            points: [
                "**Strong Fundamentals:** Focus on clearing your concepts in Physics, Chemistry, and Mathematics.",
                "**Problem-Solving Skills:** JEE is all about applying concepts. Solve a variety of problems daily.",
                "**Mock Tests are Crucial:** Regularly take mock tests to simulate the exam environment and analyze your performance.",
                "**Time Management:** Develop a strategy to attempt the paper. Know which section to start with and how much time to allocate."
            ]
        },
        neet: {
            title: "Conquering NEET",
            points: [
                "**NCERT is the Key:** Master the NCERT textbooks for Biology, Chemistry, and Physics.",
                "**Focus on Biology:** Biology carries the highest weightage. Ensure you are thorough with every diagram and definition.",
                "**Practice MCQs:** Solve as many multiple-choice questions as possible to improve speed and accuracy.",
                "**Negative Marking Awareness:** Be cautious while attempting questions, as there is negative marking."
            ]
        },
        upsc: {
            title: "Navigating the UPSC Civil Services Exam",
            points: [
                "**Current Affairs:** Stay updated with daily news and read newspapers and magazines regularly.",
                "**Answer Writing Practice:** For Mains, the ability to write structured and concise answers is vital.",
                "**Optional Subject:** Choose your optional subject wisely and prepare it thoroughly.",
                "**Patience and Perseverance:** The UPSC journey is a marathon, not a sprint. Stay motivated and consistent."
            ]
        }
    };

    const currentGuide = studyContent[activeTab];

    return (
        <div className="max-w-4xl mx-auto bg-white p-8 rounded-lg shadow-lg">
            <h1 className="text-3xl font-bold text-center mb-6">Interactive Study Guides</h1>
            <div className="flex justify-center border-b mb-6">
                <button onClick={() => setActiveTab('boards')} className={`px-4 py-2 font-semibold ${activeTab === 'boards' ? 'border-b-2 border-blue-500 text-blue-600' : 'text-gray-500'}`}>Board Exams</button>
                <button onClick={() => setActiveTab('iit_jee')} className={`px-4 py-2 font-semibold ${activeTab === 'iit_jee' ? 'border-b-2 border-blue-500 text-blue-600' : 'text-gray-500'}`}>IIT-JEE</button>
                <button onClick={() => setActiveTab('neet')} className={`px-4 py-2 font-semibold ${activeTab === 'neet' ? 'border-b-2 border-blue-500 text-blue-600' : 'text-gray-500'}`}>NEET</button>
                <button onClick={() => setActiveTab('upsc')} className={`px-4 py-2 font-semibold ${activeTab === 'upsc' ? 'border-b-2 border-blue-500 text-blue-600' : 'text-gray-500'}`}>UPSC</button>
            </div>
            
            <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-4">{currentGuide.title}</h2>
                <ul className="space-y-3 list-disc list-inside text-gray-700">
                    {currentGuide.points.map((point, index) => (
                        <li key={index} dangerouslySetInnerHTML={{ __html: point.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }}></li>
                    ))}
                </ul>
            </div>

            <div className="text-center mt-8">
                <button onClick={onGoHome} className="text-blue-600 hover:underline font-semibold">&larr; Back to Home</button>
            </div>
        </div>
    );
};

// Loading Component
const LoadingComponent = () => {
    const [elapsedTime, setElapsedTime] = useState(0);
    useEffect(() => {
        const timerId = setInterval(() => setElapsedTime(prevTime => prevTime + 1), 1000);
        return () => clearInterval(timerId);
    }, []);

    return (
        <div className="text-center p-10">
            <div className="text-2xl font-semibold mb-4">Generating your personalized test. Please wait for 30 seconds..</div>
            <div className="text-5xl font-bold text-blue-600">{elapsedTime}</div>
            <div className="text-lg text-gray-600 mt-2">seconds elapsed</div>
        </div>
    );
};

// Test Page Component
const TestPage = ({ questions, loading, error, onSubmit, course, markedForReview, setMarkedForReview, userAnswers, setUserAnswers }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(course.duration * 60); 
  const [isConfirmingSubmit, setIsConfirmingSubmit] = useState(false);

  const handleFinalSubmit = useCallback(() => {
    setIsConfirmingSubmit(false);
    onSubmit(userAnswers);
  }, [onSubmit, userAnswers]);

  const handleSubmitClick = () => {
      setIsConfirmingSubmit(true);
  };

  useEffect(() => {
    if (timeLeft <= 0) {
      onSubmit(userAnswers);
      return;
    }
    const timerId = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
    return () => clearTimeout(timerId);
  }, [timeLeft, onSubmit, userAnswers]);

  const handleOptionSelect = (questionIndex, option) => {
      setUserAnswers(prev => ({ ...prev, [questionIndex]: option }));
  };

  const handleMarkForReview = (index) => {
      setMarkedForReview(prev => {
          if(prev.includes(index)) {
              return prev.filter(i => i !== index);
          } else {
              return [...prev, index];
          }
      });
  };

  const handleNext = () => { if (currentQuestionIndex < questions.length - 1) setCurrentQuestionIndex(currentQuestionIndex + 1); };
  const handlePrev = () => { if (currentQuestionIndex > 0) setCurrentQuestionIndex(currentQuestionIndex - 1); };

  if (loading) return <LoadingComponent />;
  if (error) return <div className="text-center text-red-500 text-xl font-semibold p-8 bg-red-50 rounded-lg">{error}</div>;
  if (questions.length === 0) return <div className="text-center text-xl font-semibold">Generating questions...</div>;

  const currentQuestion = questions[currentQuestionIndex];
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
      <>
        {isConfirmingSubmit && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
                <div className="bg-white p-8 rounded-lg shadow-2xl text-center">
                    <h2 className="text-2xl font-bold mb-4">Are you sure?</h2>
                    <p className="text-gray-700 mb-6">Do you want to end the test and submit your answers?</p>
                    <div className="flex justify-center gap-4">
                        <button onClick={() => setIsConfirmingSubmit(false)} className="bg-gray-300 text-gray-800 font-bold py-2 px-6 rounded-lg hover:bg-gray-400">Continue Test</button>
                        <button onClick={handleFinalSubmit} className="bg-red-500 text-white font-bold py-2 px-6 rounded-lg hover:bg-red-600">Submit</button>
                    </div>
                </div>
            </div>
        )}
        <div className="flex flex-col md:flex-row gap-8">
            <div className="flex-grow max-w-4xl mx-auto bg-white p-6 rounded-lg shadow-lg">
                <div className="flex justify-between items-center mb-4 border-b pb-4">
                    <h1 className="text-2xl font-bold">{course?.name} Mock Test</h1>
                    <div className="text-xl font-bold text-red-500">
                        Time Left: {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
                    </div>
                </div>
              <div className="mb-6">
                <h2 className="text-xl font-semibold mb-2">Question {currentQuestionIndex + 1} of {questions.length}</h2>
                <p className="text-lg text-gray-800">{currentQuestion.question}</p>
              </div>
              <div className="space-y-4">
                {currentQuestion.options.map((option, index) => (
                  <div key={index}
                       className={`p-4 rounded-lg cursor-pointer border-2 transition-colors ${userAnswers[currentQuestionIndex] === option ? 'bg-blue-100 border-blue-500' : 'bg-gray-50 border-gray-200 hover:bg-gray-100'}`}
                       onClick={() => handleOptionSelect(currentQuestionIndex, option)}>
                    {option}
                  </div>
                ))}
              </div>
              <div className="flex justify-between items-center mt-8">
                <button onClick={handlePrev} disabled={currentQuestionIndex === 0} className="bg-gray-300 text-gray-800 font-bold py-2 px-6 rounded-lg hover:bg-gray-400 disabled:bg-gray-200 disabled:cursor-not-allowed">Previous</button>
                <button onClick={() => handleMarkForReview(currentQuestionIndex)} className={`${markedForReview.includes(currentQuestionIndex) ? 'bg-yellow-400' : 'bg-gray-200'} text-gray-800 font-bold py-2 px-4 rounded-lg hover:bg-yellow-300`}>
                    <BookmarkIcon /> {markedForReview.includes(currentQuestionIndex) ? 'Marked' : 'Mark for Review'}
                </button>
                {currentQuestionIndex === questions.length - 1 ? (
                  <button onClick={handleSubmitClick} className="bg-green-500 text-white font-bold py-2 px-6 rounded-lg hover:bg-green-600">Submit Test</button>
                ) : (
                  <button onClick={handleNext} className="bg-blue-500 text-white font-bold py-2 px-6 rounded-lg hover:bg-blue-600">Next</button>
                )}
              </div>
            </div>

            <div className="w-full md:w-64 bg-white p-4 rounded-lg shadow-lg">
                <h3 className="text-lg font-bold mb-4 text-center">Question Palette</h3>
                <div className="grid grid-cols-5 gap-2">
                    {questions.map((_, index) => {
                        const isAnswered = userAnswers[index] !== undefined;
                        const isMarked = markedForReview.includes(index);
                        let statusClass = 'bg-gray-300 hover:bg-gray-400';
                        if(isAnswered) statusClass = 'bg-green-500 hover:bg-green-600 text-white';
                        if(isMarked) statusClass = 'bg-yellow-400 hover:bg-yellow-500';
                        if(index === currentQuestionIndex) statusClass = 'ring-2 ring-blue-500';

                        return (
                            <button key={index} onClick={() => setCurrentQuestionIndex(index)} className={`w-10 h-10 rounded-md flex items-center justify-center font-bold ${statusClass}`}>
                                {index + 1}
                            </button>
                        )
                    })}
                </div>
            </div>
        </div>
    </>
  );
};

// Results Page Component
const ResultsPage = ({ questions, userAnswers, onGoHome, onGetAIAnalysis, aiAnalysis, isAnalyzing, onReattemptWrong, courseName }) => {
    const [reviewFilter, setReviewFilter] = useState('all');
    let score = 0;
    questions.forEach((q, index) => { if (userAnswers[index] === q.answer) score++; });
    
    const filteredQuestions = questions.filter((q, index) => {
        if(reviewFilter === 'correct') return userAnswers[index] === q.answer;
        if(reviewFilter === 'incorrect') return userAnswers[index] && userAnswers[index] !== q.answer;
        if(reviewFilter === 'unanswered') return !userAnswers[index];
        return true;
    });

    const downloadPDF = () => {
        if (typeof window.jspdf === 'undefined' || typeof window.jspdf.jsPDF === 'undefined') {
            alert("PDF library is not loaded yet. Please try again in a moment.");
            return;
        }
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();
        
        doc.text("Studylabs - Mock Test Results", 14, 16);
        doc.setFontSize(12);
        doc.text(`Course: ${courseName}`, 14, 24);
        doc.text(`Score: ${score} / ${questions.length}`, 14, 30);

        if(aiAnalysis) {
            const splitAnalysis = doc.splitTextToSize(aiAnalysis, 180);
            let y = 40;
            if (y + (splitAnalysis.length * 5) > 280) { // check if it fits on the page
                doc.addPage();
                y = 16;
            }
            doc.text("AI Performance Analysis", 14, y);
            y += 8;
            doc.text(splitAnalysis, 14, y);
        }
        
        doc.addPage();
        doc.text("Questions & Solutions", 14, 16);
        const tableData = questions.map((q, i) => [
            i + 1,
            q.question,
            userAnswers[i] || "Not Answered",
            q.answer
        ]);

        doc.autoTable({
            head: [['Q#', 'Question', 'Your Answer', 'Correct Answer']],
            body: tableData,
            startY: 24,
            styles: {
                cellPadding: 2,
                fontSize: 8,
            },
            headStyles: {
                fillColor: [22, 160, 133],
                textColor: 255,
                fontStyle: 'bold',
            },
            columnStyles: {
                0: { cellWidth: 10 },
                1: { cellWidth: 'auto' },
                2: { cellWidth: 30 },
                3: { cellWidth: 30 },
            }
        });

        doc.save("Studylabs_Test_Solutions.pdf");
    };

    return (
        <div className="max-w-4xl mx-auto bg-white p-8 rounded-lg shadow-lg">
            <h1 className="text-3xl font-bold text-center mb-4">Test Results</h1>
            <p className="text-2xl text-center font-semibold mb-8">You scored <span className="text-green-600">{score}</span> out of <span className="text-blue-600">{questions.length}</span></p>
            
            <div className="flex flex-wrap justify-center gap-4 mb-8">
                <button onClick={onGetAIAnalysis} disabled={isAnalyzing} className="bg-gradient-to-r from-purple-500 to-indigo-600 text-white font-bold py-3 px-6 rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-wait">
                    <SparklesIcon /> {isAnalyzing ? 'Analyzing...' : 'View Analytics'}
                </button>
                 <button onClick={onReattemptWrong} className="bg-orange-500 text-white font-bold py-3 px-6 rounded-lg hover:bg-orange-600 transition">Re-attempt Wrong</button>
            </div>

            {aiAnalysis && (
                <div className="bg-gray-50 p-6 rounded-lg mb-8 border border-gray-200">
                    <h2 className="text-2xl font-bold mb-3 text-gray-800">AI Insights</h2>
                    <div className="prose max-w-none text-gray-700">{aiAnalysis.split('\n').map((line, i) => <p key={i}>{line}</p>)}</div>
                </div>
            )}
            
            <div className="border-t pt-8">
                <h2 className="text-2xl font-bold text-center mb-4">Review Your Answers</h2>
                <div className="flex justify-center gap-2 mb-6">
                    <button onClick={() => setReviewFilter('all')} className={`px-4 py-2 rounded-lg font-semibold ${reviewFilter === 'all' ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}>All</button>
                    <button onClick={() => setReviewFilter('correct')} className={`px-4 py-2 rounded-lg font-semibold ${reviewFilter === 'correct' ? 'bg-green-500 text-white' : 'bg-gray-200'}`}>Correct</button>
                    <button onClick={() => setReviewFilter('incorrect')} className={`px-4 py-2 rounded-lg font-semibold ${reviewFilter === 'incorrect' ? 'bg-red-500 text-white' : 'bg-gray-200'}`}>Incorrect</button>
                    <button onClick={() => setReviewFilter('unanswered')} className={`px-4 py-2 rounded-lg font-semibold ${reviewFilter === 'unanswered' ? 'bg-yellow-500 text-white' : 'bg-gray-200'}`}>Unanswered</button>
                </div>
                <div className="space-y-6">
                    {filteredQuestions.map((q, index) => {
                        const originalIndex = questions.findIndex(origQ => origQ.question === q.question);
                        return (
                            <div key={originalIndex} className={`p-4 rounded-lg border-l-4 ${userAnswers[originalIndex] === q.answer ? 'border-green-500 bg-green-50' : 'border-red-500 bg-red-50'}`}>
                                <p className="font-bold text-lg mb-2">{originalIndex + 1}. {q.question}</p>
                                <p className={`font-semibold ${userAnswers[originalIndex] === q.answer ? 'text-green-700' : 'text-red-700'}`}>Your Answer: {userAnswers[originalIndex] || 'Not Answered'}</p>
                                {userAnswers[originalIndex] !== q.answer && <p className="font-semibold text-blue-700">Correct Answer: {q.answer}</p>}
                            </div>
                        )
                    })}
                </div>
            </div>

            <div className="text-center mt-8 space-x-4">
                 <button onClick={downloadPDF} className="bg-gray-700 text-white font-bold py-3 px-6 rounded-lg hover:bg-gray-800 transition">Download Solutions (PDF)</button>
                <button onClick={onGoHome} className="bg-blue-500 text-white font-bold py-3 px-6 rounded-lg hover:bg-blue-600 transition">Back to Home</button>
            </div>
        </div>
    );
};

// Footer Component
const Footer = () => (
    <footer className="bg-white mt-12 py-6 border-t">
        <div className="container mx-auto text-center text-gray-600">
            <p>&copy; 2025 Studylabs. All Rights Reserved.</p>
            <p>Your ultimate destination for exam preparation-Deepak.</p>
        </div>
    </footer>
);

export default App;

import { useEffect, useState } from "react";
import {
  Flame,
  Zap,
  BookOpen,
  Target,
  Trophy,
  User,
  ArrowRight
} from "lucide-react";

import { courses } from "../utils/utils";
import Quiz from "../components/Quiz";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import Statsbar from "../components/Statsbar";
import LessonCard from "../components/LessonCard";

import { getLessonById, getLessons } from "../services/lessonService";
import { completeLessons as saveLessonCompletion, getProgress } from "../services/progressService";
import getSavedValue from "../utils/utils";

function Home() {
  const [activePage, setActivePage] = useState("Learn"); 
  const [loading, setLoading] = useState(false);
  const [progressLoading, setProgressLoading] = useState(true);
  const [progressError, setProgressError] = useState("");

  const [direction, setDirection] = useState(() => {
    const savedDirection = getSavedValue("lingox-direction", "en-xh");
    return ["en-xh", "xh-en"].includes(savedDirection) ? savedDirection : "en-xh";
  });

  const [xp, setXp] = useState(() =>
    getSavedValue("lingox-xp", 0)
  );

  const [streak, setStreak] = useState(0);
  const [longestStreak, setLongestStreak] = useState(0);

  const [completed, setCompleted] = useState(() =>
    getSavedValue("lingox-completed", [])
  );

  const [activeLesson, setActiveLesson] = useState(null);
  const [lessons, setLessons] = useState([]);
  const [error, setError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  const course = courses[direction];

  // the direction values will be using the backend structure
  const directionMap = {
    "en-xh": "english-to-xhosa",
    "xh-en": "xhosa-to-english"
  };

  console.log("Current direction: ", direction);
  console.log("Mapped direction: ", directionMap[direction]);

  useEffect(() => {
    const loadProgress = async () => {
      try {
        const progress = await getProgress();
        setStreak(progress.streak);
        setXp(progress.xp ?? 0);
        setLongestStreak(progress.longestStreak);
        const completedLessons = progress.completedLessons ?? [];
        setCompleted(Array.isArray(completedLessons) ? completedLessons : []);

      } catch (error) {
        setProgressError(error.message);
      } finally {
        setProgressLoading(false);
      }
    }

    loadProgress();
  }, []);

  useEffect(() => {
    const fetchLessons = async () => {
      try {
        setLoading(true);
        setError("");
        const data = await getLessons({ direction: directionMap[direction] })
        console.log("Lessons recieved from backend: ", data);
        setLessons(data);
      } catch (err) {
        console.error("Failed to fetch lessons: ", err);
        setError(err.message || "Could not fetch lessons");
        setLessons([]);
      } finally {
        setLoading(false);
      }
    }

    fetchLessons();
  }, [direction, reloadKey]);

  // save preferences and progress
  useEffect(() => {
    localStorage.setItem("lingox-direction", JSON.stringify(direction));
  }, [direction]);

  useEffect(() => {
    localStorage.setItem("lingox-xp", JSON.stringify(xp));
  }, [xp]);

  useEffect(() => {
    localStorage.setItem("lingox-completed", JSON.stringify(completed));
  }, [completed]);

  useEffect(() => {
    localStorage.setItem("lingox-streak", JSON.stringify(streak))
  }, [streak])

  function isCompleted(lessonId) {
    return Array.isArray(completed) && completed.includes(`${direction}-${lessonId}`);
  }

  function isLocked(index) {
    if (index === 0) return false;

    const previousLesson = lessons[index - 1];
    console.log(previousLesson)

    return !isCompleted(previousLesson.id);
  }

  // for debugging purposes
  console.log("Direction:", direction);
  console.log("Direction type:", typeof direction);
  console.log("Saved direction:", localStorage.getItem("lingox-direction"));

  // fetch a full lesson when the user selects it
  const openLesson = async (lesson) => {
    try {
      const fullLesson = await getLessonById(lesson.id, directionMap[direction]);
      setActiveLesson({ ...fullLesson, direction });
    } catch (error) {
      setError(error.message || "Failed to fetch the lesson at your frontend");
    }
  }

  async function finishLesson(score) {
    if (!activeLesson) return;

    try {
      setProgressError("");
      const result = await saveLessonCompletion(activeLesson.id, activeLesson.direction);
      setXp(result.progress.xp);

      setCompleted(result.progress.completedLessons);
      setStreak(result.progress.streak);
      setActiveLesson(null)
    } catch (error) {
      console.error("Lesson submission error: ", error);
      setProgressError(error.message);
      throw error;
    }
  }

  const completedCount = lessons.filter((lesson) =>
    isCompleted(lesson.id)
  ).length;

  const progress = lessons.length > 0
    ? Math.round((completedCount / lessons.length) * 100) : 0;

  if (activeLesson) {
    return (
      <Quiz
        lesson={activeLesson}
        onComplete={finishLesson}
        onExit={() => setActiveLesson(null)}
      />
    );
  }

  if (progressLoading) {
    return <p>Loading your learning progress...</p>
  }

  return (
    <div className="app-layout">
      <Sidebar
        activePage={activePage}
        setActivePage={setActivePage}
      />

      <main className="main-content">
        <Header
          direction={direction}
          setDirection={setDirection}
          xp={xp}
          streak={streak}
        />

        {loading && (
          <section className="page-section">
            <p>Loading your lessons...</p>
          </section>
        )}

        {!loading && error && (
          <section className="page-section">
            <p>{error}</p>
            <button className="primary-button" onClick={() => setReloadKey(current => current + 1)}>
              Try again.
            </button>
          </section>
        )}

        {!loading && !error && (
          <>
            {activePage === "Learn" && (
              <>
                <section className="welcome-section">
                  <div>
                    <span className="eyebrow">YOUR LEARNING JOURNEY</span>
                    <h1>Ready to learn something new?</h1>
                    <p>
                      {course.subtitle}. Take one lesson at a time.
                    </p>
                  </div>
    
                  <div className="welcome-icon">🌍</div>
                </section>
    
                <section className="stats-grid">
                  <Statsbar
                    icon={Zap}
                    title="Total XP"
                    value={xp}
                    description="Experience points"
                    color="#f4b400"
                  />
    
                  <Statsbar
                    icon={Flame}
                    title="Day streak"
                    value={streak}
                    description="Keep learning daily"
                    color="#ff922b"
                  />
    
                  <Statsbar
                    icon={BookOpen}
                    title="Completed"
                    value={completedCount}
                    description="Lessons completed"
                    color="#58cc02"
                  />
    
                  <Statsbar
                    icon={Target}
                    title="Progress"
                    value={`${progress}%`}
                    description="Course completion"
                    color="#3988e8"
                  />
                </section>
    
                <section className="course-section">
                  <div className="section-heading">
                    <div>
                      <span className="eyebrow">YOUR COURSE</span>
                      <h2>{course.title}</h2>
                      <p>{course.subtitle}</p>
                    </div>
    
                    <div className="course-progress">
                      <strong>{progress}%</strong>
                      <span>Completed</span>
                    </div>
                  </div>
    
                  <div className="progress-track">
                    <div style={{ width: `${progress}%` }} />
                  </div>
    
                  <div className="lesson-list">
                    {lessons.length > 0 ? (
                      lessons.map((lesson, index) => (
                        <LessonCard
                          key={lesson.id}
                          lesson={lesson}
                          completed={isCompleted(lesson.id)}
                          locked={isLocked(index)}
                          onClick={() => openLesson(lesson)}
                        />
                    ))) : (
                      <p>No lessons are available for this course yet.</p>
                    )}
                  </div>
                </section>
              </>
            )}
            {activePage === "Lessons" && (
              <section className="page-section">
                <span className="eyebrow">YOUR CURRICULUM</span>
                <h1>All lessons</h1>
                <p>Explore your available learning activities.</p>

                <div className="lesson-list">
                  {lessons.map((lesson, index) => (
                    <LessonCard
                      key={lesson.id}
                      lesson={lesson}
                      completed={isCompleted(lesson.id)}
                      locked={isLocked(index)}
                      onClick={() => openLesson(lesson)}
                    />
                  ))}
                </div>
              </section>
            )}

            {activePage === "Practise" && (
              <section className="empty-page">
                <Target size={45} color="#58cc02" />
                <h1>Practice makes progress!</h1>
                <p>
                  Additional vocabulary and revision exercises
                  are coming soon.
                </p>
                <button
                  className="primary-button"
                  onClick={() => setActivePage("Learn")}
                >
                  Continue learning <ArrowRight size={18} />
                </button>
              </section>
            )}

            {activePage === "Leaderboard" && (
              <section className="empty-page">
                <Trophy size={45} color="#eab308" />
                <h1>Leaderboard</h1>
                <p>
                  Compete with other language learners.
                  Rankings are coming soon.
                </p>
              </section>
            )}

            {activePage === "Profile" && (
              <section className="empty-page">
                <User size={45} color="#58cc02" />
                <h1>Your learner profile</h1>
                <p>Total XP earned: {xp}</p>
                <p>Lessons completed: {completedCount}</p>
                <p>Current course: {course.title}</p>
              </section>
            )}
          </>
        )}
      </main>
    </div>
  );
}

export default Home;
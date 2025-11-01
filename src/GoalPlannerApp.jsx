import React, { useState, useEffect } from 'react';
import { Calendar, Plus, Award, Clock, Lock, Palette, Star, CheckCircle, Circle, Menu, X, TrendingUp, Coffee, Briefcase } from 'lucide-react';

const GoalPlannerApp = () => {
  const [currentScreen, setCurrentScreen] = useState('home');
  const [goals, setGoals] = useState([]);
  const [activities, setActivities] = useState([]);
  const [points, setPoints] = useState(0);
  const [level, setLevel] = useState(1);
  const [selectedTheme, setSelectedTheme] = useState('pink'); // default to pink as requested
  const [selectedPet, setSelectedPet] = useState('🐧');
  const [showMenu, setShowMenu] = useState(false);
  const [focusMode, setFocusMode] = useState(false);
  const [timeStats, setTimeStats] = useState({ work: 0, break: 0, hobby: 0 });
  const [rewards, setRewards] = useState([
    { id: 1, name: 'สติกเกอร์แมว', cost: 50, unlocked: false, icon: '😺' },
    { id: 2, name: 'ธีมสีชมพู', cost: 100, unlocked: false, icon: '🌸' },
    { id: 3, name: 'เพื่อนสุนัข', cost: 150, unlocked: false, icon: '🐕' },
    { id: 4, name: 'ธีมมืด', cost: 200, unlocked: false, icon: '🌙' }
  ]);

  const themes = {
    blue: 'from-blue-100 to-blue-50',
    pink: 'from-pink-100 to-pink-50',
    purple: 'from-purple-100 to-purple-50',
    green: 'from-green-100 to-green-50'
  };

  const pets = ['🐧', '😺', '🐕', '🐰', '🦊', '🐻'];

  useEffect(() => {
    const xpNeeded = level * 100;
    if (points >= xpNeeded) {
      setLevel(level + 1);
      alert(`🎉 ขึ้นเลเวล ${level + 1}!`);
    }
  }, [points]);

  const addGoal = (goalText, day, priority = 'medium') => {
    const newGoal = {
      id: Date.now(),
      text: goalText,
      day: day,
      completed: false,
      priority: priority,
      time: priority === 'high' ? '09:00' : priority === 'medium' ? '14:00' : '18:00'
    };
    setGoals([...goals, newGoal]);
  };

  const toggleGoal = (id) => {
    const goal = goals.find(g => g.id === id);
    if (!goal.completed) {
      setPoints(points + 20);
      alert('🎉 +20 แต้ม!');
    }
    setGoals(goals.map(g => g.id === id ? { ...g, completed: !g.completed } : g));
  };

  const addActivity = (type, duration) => {
    const newStats = { ...timeStats };
    newStats[type] += duration;
    setTimeStats(newStats);
  };

  const unlockReward = (rewardId) => {
    const reward = rewards.find(r => r.id === rewardId);
    if (points >= reward.cost && !reward.unlocked) {
      setPoints(points - reward.cost);
      setRewards(rewards.map(r => r.id === rewardId ? { ...r, unlocked: true } : r));
      alert(`🎁 ปลดล็อค ${reward.name} สำเร็จ!`);
    }
  };

  // Home Screen
  const HomeScreen = () => (
    <div className={`min-h-screen bg-gradient-to-b ${themes[selectedTheme]} p-4`}>
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-2">
            <div className="text-4xl">{selectedPet}</div>
            <div>
              <div className="font-bold text-lg">Level {level}</div>
              <div className="text-sm text-gray-600">{points} / {level * 100} XP</div>
            </div>
          </div>
          <button onClick={() => setShowMenu(!showMenu)} className="p-2">
            <Menu size={24} />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="bg-white rounded-full h-3 mb-6 overflow-hidden">
          <div 
            className="bg-gradient-to-r from-yellow-400 to-orange-400 h-full transition-all"
            style={{ width: `${(points % (level * 100)) / (level * 100) * 100}%` }}
          />
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="bg-white p-3 rounded-xl shadow-sm text-center">
            <div className="text-red-500 mb-1">❤️</div>
            <div className="text-xs">สุขภาพ</div>
            <div className="font-bold">85%</div>
          </div>
          <div className="bg-white p-3 rounded-xl shadow-sm text-center">
            <div className="text-yellow-500 mb-1">⭐</div>
            <div className="text-xs">แต้ม</div>
            <div className="font-bold">{points}</div>
          </div>
          <div className="bg-white p-3 rounded-xl shadow-sm text-center">
            <div className="text-blue-500 mb-1">🏆</div>
            <div className="text-xs">เลเวล</div>
            <div className="font-bold">{level}</div>
          </div>
        </div>

        {/* Popular Tasks */}
        <div className="bg-white rounded-2xl p-4 mb-6 shadow-sm">
          <h3 className="font-bold mb-3 flex items-center gap-2">
            <Star size={18} className="text-yellow-500" />
            งานยอดนิยม
          </h3>
          <div className="space-y-2">
            <button onClick={() => {
              addGoal('อ่านหนังสือ 30 นาที', 'today', 'medium');
              setCurrentScreen('schedule');
            }} className="w-full text-left p-2 hover:bg-gray-50 rounded-lg">
              📚 อ่านหนังสือ
            </button>
            <button onClick={() => {
              addGoal('ออกกำลังกาย', 'today', 'high');
              setCurrentScreen('schedule');
            }} className="w-full text-left p-2 hover:bg-gray-50 rounded-lg">
              🏃 ออกกำลังกาย
            </button>
            <button onClick={() => {
              addGoal('ทำงานโปรเจค', 'today', 'high');
              setCurrentScreen('schedule');
            }} className="w-full text-left p-2 hover:bg-gray-50 rounded-lg">
              💼 ทำงานโปรเจค
            </button>
          </div>
        </div>

        {/* Navigation */}
        <div className="grid grid-cols-4 gap-3">
          <button onClick={() => setCurrentScreen('schedule')} className="bg-white p-4 rounded-2xl shadow-sm text-center hover:shadow-md transition-shadow">
            <Calendar className="mx-auto mb-2 text-blue-500" size={24} />
            <div className="text-xs font-medium">ตารางเวลา</div>
          </button>
          <button onClick={() => setCurrentScreen('stats')} className="bg-white p-4 rounded-2xl shadow-sm text-center hover:shadow-md transition-shadow">
            <TrendingUp className="mx-auto mb-2 text-green-500" size={24} />
            <div className="text-xs font-medium">สถิติ</div>
          </button>
          <button onClick={() => setCurrentScreen('rewards')} className="bg-white p-4 rounded-2xl shadow-sm text-center hover:shadow-md transition-shadow">
            <Award className="mx-auto mb-2 text-yellow-500" size={24} />
            <div className="text-xs font-medium">รางวัล</div>
          </button>
          <button onClick={() => setCurrentScreen('focus')} className="bg-white p-4 rounded-2xl shadow-sm text-center hover:shadow-md transition-shadow">
            <Lock className="mx-auto mb-2 text-purple-500" size={24} />
            <div className="text-xs font-medium">โฟกัส</div>
          </button>
        </div>
      </div>
    </div>
  );

  // Schedule Screen
  const ScheduleScreen = () => {
    const [newGoal, setNewGoal] = useState('');
    const [selectedDay, setSelectedDay] = useState('today');

    return (
      <div className={`min-h-screen bg-gradient-to-b ${themes[selectedTheme]} p-4`}>
        <div className="max-w-md mx-auto">
          <div className="flex items-center justify-between mb-6">
            <button onClick={() => setCurrentScreen('home')} className="text-blue-500">← กลับ</button>
            <h2 className="text-xl font-bold">เป้าหมายวันพุธ</h2>
            <div className="w-8"></div>
          </div>

          {/* Add Goal */}
          <div className="bg-white rounded-2xl p-4 mb-4 shadow-sm">
            <div className="flex gap-2 mb-3">
              <input
                type="text"
                value={newGoal}
                onChange={(e) => setNewGoal(e.target.value)}
                placeholder="เพิ่มเป้าหมายใหม่..."
                className="flex-1 p-2 border rounded-lg"
              />
              <button 
                onClick={() => {
                  if (newGoal.trim()) {
                    addGoal(newGoal, selectedDay);
                    setNewGoal('');
                  }
                }}
                className="bg-blue-500 text-white p-2 rounded-lg"
              >
                <Plus size={20} />
              </button>
            </div>
            <select 
              value={selectedDay}
              onChange={(e) => setSelectedDay(e.target.value)}
              className="w-full p-2 border rounded-lg"
            >
              <option value="today">วันนี้</option>
              <option value="tomorrow">พรุ่งนี้</option>
              <option value="thisweek">สัปดาห์นี้</option>
            </select>
          </div>

          {/* Goals List */}
          <div className="space-y-3">
            {goals.filter(g => g.day === selectedDay).sort((a, b) => {
              const priority = { high: 0, medium: 1, low: 2 };
              return priority[a.priority] - priority[b.priority];
            }).map((goal) => (
              <div key={goal.id} className="bg-white rounded-2xl p-4 shadow-sm flex items-center gap-3">
                <button onClick={() => toggleGoal(goal.id)}>
                  {goal.completed ? 
                    <CheckCircle className="text-green-500" size={24} /> : 
                    <Circle className="text-gray-300" size={24} />
                  }
                </button>
                <div className="flex-1">
                  <div className={`font-medium ${goal.completed ? 'line-through text-gray-400' : ''}`}>
                    {goal.text}
                  </div>
                  <div className="text-xs text-gray-500 flex items-center gap-2">
                    <Clock size={12} /> {goal.time}
                    <span className={`px-2 py-0.5 rounded ${
                      goal.priority === 'high' ? 'bg-red-100 text-red-600' :
                      goal.priority === 'medium' ? 'bg-yellow-100 text-yellow-600' :
                      'bg-green-100 text-green-600'
                    }`}>
                      {goal.priority === 'high' ? 'สำคัญมาก' :
                       goal.priority === 'medium' ? 'ปานกลาง' : 'ทำได้เมื่อว่าง'}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {goals.filter(g => g.day === selectedDay).length === 0 && (
            <div className="text-center text-gray-400 mt-8">
              <div className="text-4xl mb-2">📝</div>
              <div>ยังไม่มีเป้าหมายในวันนี้</div>
            </div>
          )}
        </div>
      </div>
    );
  };

  // Stats Screen
  const StatsScreen = () => {
    const total = timeStats.work + timeStats.break + timeStats.hobby;
    const workPercent = total > 0 ? (timeStats.work / total * 100) : 0;
    const breakPercent = total > 0 ? (timeStats.break / total * 100) : 0;
    const hobbyPercent = total > 0 ? (timeStats.hobby / total * 100) : 0;

    return (
      <div className={`min-h-screen bg-gradient-to-b ${themes[selectedTheme]} p-4`}>
        <div className="max-w-md mx-auto">
          <div className="flex items-center justify-between mb-6">
            <button onClick={() => setCurrentScreen('home')} className="text-blue-500">← กลับ</button>
            <h2 className="text-xl font-bold">สถิติการใช้เวลา</h2>
            <div className="w-8"></div>
          </div>

          <div className="bg-white rounded-2xl p-6 mb-4 shadow-sm">
            <h3 className="font-bold mb-4">สรุปวันนี้</h3>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="flex items-center gap-2">
                    <Briefcase size={16} className="text-blue-500" />
                    งาน/เรียน
                  </span>
                  <span className="font-bold">{timeStats.work} นาที</span>
                </div>
                <div className="bg-gray-200 rounded-full h-2 overflow-hidden">
                  <div className="bg-blue-500 h-full" style={{ width: `${workPercent}%` }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <span className="flex items-center gap-2">
                    <Coffee size={16} className="text-green-500" />
                    พักผ่อน
                  </span>
                  <span className="font-bold">{timeStats.break} นาที</span>
                </div>
                <div className="bg-gray-200 rounded-full h-2 overflow-hidden">
                  <div className="bg-green-500 h-full" style={{ width: `${breakPercent}%` }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <span className="flex items-center gap-2">
                    <Star size={16} className="text-purple-500" />
                    งานอดิเรก
                  </span>
                  <span className="font-bold">{timeStats.hobby} นาที</span>
                </div>
                <div className="bg-gray-200 rounded-full h-2 overflow-hidden">
                  <div className="bg-purple-500 h-full" style={{ width: `${hobbyPercent}%` }} />
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <h3 className="font-bold mb-4">เพิ่มกิจกรรม</h3>
            <div className="space-y-2">
              <button onClick={() => addActivity('work', 30)} className="w-full p-3 bg-blue-50 rounded-lg text-left hover:bg-blue-100">
                ทำงาน/เรียน +30 นาที
              </button>
              <button onClick={() => addActivity('break', 15)} className="w-full p-3 bg-green-50 rounded-lg text-left hover:bg-green-100">
                พักผ่อน +15 นาที
              </button>
              <button onClick={() => addActivity('hobby', 30)} className="w-full p-3 bg-purple-50 rounded-lg text-left hover:bg-purple-100">
                งานอดิเรก +30 นาที
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Rewards Screen
  const RewardsScreen = () => (
    <div className={`min-h-screen bg-gradient-to-b ${themes[selectedTheme]} p-4`}>
      <div className="max-w-md mx-auto">
        <div className="flex items-center justify-between mb-6">
          <button onClick={() => setCurrentScreen('home')} className="text-blue-500">← กลับ</button>
          <h2 className="text-xl font-bold">ร้านรางวัล</h2>
          <div className="text-yellow-500 font-bold">⭐ {points}</div>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-6">
          {rewards.map((reward) => (
            <div key={reward.id} className="bg-white rounded-2xl p-4 shadow-sm text-center">
              <div className="text-4xl mb-2">{reward.icon}</div>
              <div className="font-medium text-sm mb-2">{reward.name}</div>
              {reward.unlocked ? (
                <div className="text-green-500 text-sm">✓ ปลดล็อคแล้ว</div>
              ) : (
                <button
                  onClick={() => unlockReward(reward.id)}
                  disabled={points < reward.cost}
                  className={`w-full py-2 rounded-lg text-sm ${
                    points >= reward.cost
                      ? 'bg-yellow-400 hover:bg-yellow-500 text-white'
                      : 'bg-gray-200 text-gray-400'
                  }`}
                >
                  {reward.cost} แต้ม
                </button>
              )}
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm">
          <h3 className="font-bold mb-4">เลือกธีม</h3>
          <div className="grid grid-cols-4 gap-3">
            {Object.keys(themes).map((theme) => (
              <button
                key={theme}
                onClick={() => setSelectedTheme(theme)}
                className={`aspect-square rounded-xl bg-gradient-to-br ${themes[theme]} ${
                  selectedTheme === theme ? 'ring-4 ring-pink-500' : ''
                }`}
              />
            ))}
          </div>

          <h3 className="font-bold mb-4 mt-6">เลือกเพื่อน</h3>
          <div className="grid grid-cols-6 gap-2">
            {pets.map((pet) => (
              <button
                key={pet}
                onClick={() => setSelectedPet(pet)}
                className={`text-3xl p-2 rounded-lg ${
                  selectedPet === pet ? 'bg-pink-100 ring-2 ring-pink-500' : 'hover:bg-gray-100'
                }`}
              >
                {pet}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  // Focus Mode Screen
  const FocusScreen = () => {
    const [focusTime, setFocusTime] = useState(25);
    const [timeLeft, setTimeLeft] = useState(focusTime * 60);
    const [isRunning, setIsRunning] = useState(false);

    useEffect(() => {
      let interval = null;
      if (isRunning && timeLeft > 0) {
        interval = setInterval(() => {
          setTimeLeft(timeLeft - 1);
        }, 1000);
      } else if (timeLeft === 0) {
        setIsRunning(false);
        setPoints(points + 30);
        alert('🎉 โฟกัสสำเร็จ! +30 แต้ม');
        setTimeLeft(focusTime * 60);
      }
      return () => clearInterval(interval);
    }, [isRunning, timeLeft]);

    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    return (
      <div className={`min-h-screen bg-gradient-to-b ${themes[selectedTheme]} p-4`}>
        <div className="max-w-md mx-auto">
          <div className="flex items-center justify-between mb-6">
            <button onClick={() => setCurrentScreen('home')} className="text-blue-500">← กลับ</button>
            <h2 className="text-xl font-bold">โหมดโฟกัส</h2>
            <div className="w-8"></div>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-sm text-center mb-4">
            <div className="text-6xl mb-4">🔒</div>
            <h3 className="text-2xl font-bold mb-2">
              {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
            </h3>
            <p className="text-gray-600 mb-6">
              {focusMode ? 'แอปอื่นถูกล็อค' : 'พร้อมเริ่มโฟกัสแล้ว!'}
            </p>

            {!isRunning ? (
              <div className="space-y-3">
                <div className="flex gap-2 justify-center mb-4">
                  <button onClick={() => setFocusTime(15)} className={`px-4 py-2 rounded-lg ${focusTime === 15 ? 'bg-pink-500 text-white' : 'bg-gray-100'}`}>
                    15 นาที
                  </button>
                  <button onClick={() => setFocusTime(25)} className={`px-4 py-2 rounded-lg ${focusTime === 25 ? 'bg-pink-500 text-white' : 'bg-gray-100'}`}>
                    25 นาที
                  </button>
                  <button onClick={() => setFocusTime(45)} className={`px-4 py-2 rounded-lg ${focusTime === 45 ? 'bg-pink-500 text-white' : 'bg-gray-100'}`}>
                    45 นาที
                  </button>
                </div>
                <button
                  onClick={() => {
                    setIsRunning(true);
                    setFocusMode(true);
                    setTimeLeft(focusTime * 60);
                  }}
                  className="w-full bg-gradient-to-r from-pink-500 to-pink-400 text-white py-3 rounded-xl font-bold hover:shadow-lg transition-shadow"
                >
                  เริ่มโฟกัส
                </button>
              </div>
            ) : (
              <button
                onClick={() => {
                  setIsRunning(false);
                  setFocusMode(false);
                  setTimeLeft(focusTime * 60);
                }}
                className="w-full bg-red-500 text-white py-3 rounded-xl font-bold"
              >
                หยุด
              </button>
            )}
          </div>

          {focusMode && (
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h3 className="font-bold mb-3 flex items-center gap-2">
                <Lock className="text-red-500" size={18} />
                แอปที่ถูกล็อค
              </h3>
              <div className="space-y-2 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                  Facebook, Instagram, TikTok
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                  เกมส์ทั้งหมด
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                  YouTube, Netflix
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="relative">
      {currentScreen === 'home' && <HomeScreen />}
      {currentScreen === 'schedule' && <ScheduleScreen />}
      {currentScreen === 'stats' && <StatsScreen />}
      {currentScreen === 'rewards' && <RewardsScreen />}
      {currentScreen === 'focus' && <FocusScreen />}
    </div>
  );
};

export default GoalPlannerApp;
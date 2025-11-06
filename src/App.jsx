import { useState } from 'react';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  // State for all user inputs
  const [name, setName] = useState('');
  const [goal, setGoal] = useState('');
  const [breakfast, setBreakfast] = useState('');
  const [lunch, setLunch] = useState('');
  const [dinner, setDinner] = useState('');
  const [snacks, setSnacks] = useState('');

  // State to hold the calculated results
  const [results, setResults] = useState(null);

  // Event handler for the calculate button
  const handleCalculate = () => {
    // 1. Validation
    if (!name || !goal || !breakfast || !lunch || !dinner || !snacks) {
      alert("Please fill in all fields.");
      return;
    }

    const numGoal = parseFloat(goal);
    const numBreakfast = parseFloat(breakfast);
    const numLunch = parseFloat(lunch);
    const numDinner = parseFloat(dinner);
    const numSnacks = parseFloat(snacks);

    if (numGoal <= 0 || numBreakfast < 0 || numLunch < 0 || numDinner < 0 || numSnacks < 0) {
      alert("Please enter positive values. Calorie goal must be greater than 0.");
      return;
    }

    // 2. Calculation
    const totalConsumed = numBreakfast + numLunch + numDinner + numSnacks;
    const remaining = numGoal - totalConsumed;

    // 3. Determine message and color
    let message = '';
    let color = '';

    if (remaining < 0) {
      message = "You exceeded your daily calorie goal!";
      color = 'danger'; // Red warning
    } else {
      message = "You are within your daily goal!";
      color = 'success'; // Green message
    }

    // 4. Set the results state to display
    setResults({
      name: name,
      goal: numGoal,
      total: totalConsumed,
      remaining: remaining,
      message: message,
      color: color,
    });
  };

  return (
    <div className="container mt-5">
      <div className="card shadow p-4 app-card">
        <h2 className="text-center mb-4">Daily Calorie Tracker</h2>
        
        {/* Input Form */}
        <div className="row g-3">
          <div className="col-md-6">
            <label className="form-label">Name</label>
            <input
              type="text"
              className="form-control"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="col-md-6">
            <label className="form-label">Daily Calorie Goal</label>
            <input
              type="number"
              className="form-control"
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
            />
          </div>
          <div className="col-md-6">
            <label className="form-label">Breakfast Calories</label>
            <input
              type="number"
              className="form-control"
              value={breakfast}
              onChange={(e) => setBreakfast(e.target.value)}
            />
          </div>
          <div className="col-md-6">
            <label className="form-label">Lunch Calories</label>
            <input
              type="number"
              className="form-control"
              value={lunch}
              onChange={(e) => setLunch(e.target.value)}
            />
          </div>
          <div className="col-md-6">
            <label className="form-label">Dinner Calories</label>
            <input
              type="number"
              className="form-control"
              value={dinner}
              onChange={(e) => setDinner(e.target.value)}
            />
          </div>
          <div className="col-md-6">
            <label className="form-label">Snacks Calories</label>
            <input
              type="number"
              className="form-control"
              value={snacks}
              onChange={(e) => setSnacks(e.target.value)}
            />
          </div>
        </div>

        {/* Calculate Button */}
        <div className="d-grid mt-4">
          <button className="btn btn-primary" onClick={handleCalculate}>
            Calculate Calories
          </button>
        </div>

        {/* --- Results Section --- */}
        {results && (
          <div className="mt-4 p-3 border rounded results-area">
            <h3 className="text-center">Hi, {results.name}!</h3>
            <hr />
            <p><strong>Daily Calorie Goal:</strong> {results.goal} kcal</p>
            <p><strong>Total Calories Consumed:</strong> {results.total} kcal</p>
            <p><strong>Remaining Calories:</strong> {results.remaining} kcal</p>
            
            <div className={`alert alert-${results.color} mt-3 text-center`}>
              <strong>{results.message}</strong>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
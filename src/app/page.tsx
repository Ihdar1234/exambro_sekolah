'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    // Simulating login for frontend UI phase
    if (username && password) {
       router.push('/dashboard');
    } else {
       setError('Username and password are required');
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-base-200">
      <div className="card w-96 bg-base-100 shadow-xl border border-primary/10">
        <div className="card-body">
          <h2 className="card-title justify-center text-2xl font-bold text-primary mb-6">
            ExamBrowser CBT
          </h2>
          {error && <div className="alert alert-error text-sm py-2">{error}</div>}
          <form onSubmit={handleLogin}>
            <div className="form-control w-full mb-4">
              <label className="label">
                <span className="label-text font-semibold">Username</span>
              </label>
              <input 
                type="text" 
                placeholder="Type here" 
                className="input input-bordered w-full focus:input-primary" 
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>
            <div className="form-control w-full mb-6">
              <label className="label">
                <span className="label-text font-semibold">Password</span>
              </label>
              <input 
                type="password" 
                placeholder="Enter password" 
                className="input input-bordered w-full focus:input-primary"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <div className="form-control w-full mt-2">
              <button className="btn btn-primary w-full text-white">Login</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Puzzle, Flag, Calendar } from 'lucide-react';

const OTLanding = () => {
    const navigate = useNavigate();

    const activities = [
        {
            id: 'guess-the-piece',
            title: 'Guess the Piece',
            description: 'Cognitive Puzzle: Identify objects from partial views.',
            icon: <Puzzle className="w-12 h-12 text-blue-500" />,
            color: 'bg-blue-50 border-blue-200',
            path: '/ot/guess-the-piece'
        },
        {
            id: 'obstacle-course',
            title: 'Obstacle Course',
            description: 'Motor Planning: Navigate through physical challenges.',
            icon: <Flag className="w-12 h-12 text-green-500" />,
            color: 'bg-green-50 border-green-200',
            path: '/ot/obstacle-course'
        },
        {
            id: 'routine-sequencing',
            title: 'Routine Sequencing',
            description: 'Daily Living Skills: Arrange steps in correct order.',
            icon: <Calendar className="w-12 h-12 text-purple-500" />,
            color: 'bg-purple-50 border-purple-200',
            path: '/ot/routine-sequencing'
        }
    ];

    return (
        <div className="min-h-screen bg-gray-50 p-8">
            <div className="max-w-4xl mx-auto">
                <header className="mb-12 text-center">
                    <h1 className="text-4xl font-bold text-gray-900 mb-4">Occupational Therapy Activities</h1>
                    <p className="text-xl text-gray-600"> engaging games to build cognitive and motor skills.</p>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {activities.map((activity) => (
                        <div
                            key={activity.id}
                            onClick={() => navigate(activity.path)}
                            className={`p-6 rounded-xl border-2 ${activity.color} cursor-pointer transition-transform hover:scale-105 hover:shadow-lg`}
                        >
                            <div className="flex justify-center mb-4">
                                {activity.icon}
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 text-center mb-2">{activity.title}</h3>
                            <p className="text-gray-600 text-center">{activity.description}</p>
                        </div>
                    ))}
                </div>

                <div className="mt-12 text-center">
                    <button onClick={() => navigate('/')} className="text-gray-500 hover:text-gray-700 underline">
                        Back to Main Home
                    </button>
                </div>
            </div>
        </div>
    );
};

export default OTLanding;

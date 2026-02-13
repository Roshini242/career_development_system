import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import API from '../../services/api';
import Card from '../../components/common/Card';
import Loader from '../../components/common/Loader';
import { FiTarget, FiBook, FiAward, FiTrendingUp } from 'react-icons/fi';

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await API.get('/dashboard/stats');
        setStats(response.data.stats);
      } catch (error) {
        console.error('Error fetching stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold mb-8">Dashboard</h1>

      {/* Stats Grid */}
      <div className="grid md:grid-cols-4 gap-6 mb-8">
        <Card>
          <div className="flex items-center">
            <div className="bg-blue-100 p-3 rounded-full">
              <FiTarget className="w-6 h-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-gray-600 text-sm">Skills</p>
              <p className="text-2xl font-bold">{stats?.skills?.total || 0}</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center">
            <div className="bg-green-100 p-3 rounded-full">
              <FiBook className="w-6 h-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-gray-600 text-sm">Resources</p>
              <p className="text-2xl font-bold">{stats?.resources?.completed || 0}</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center">
            <div className="bg-purple-100 p-3 rounded-full">
              <FiAward className="w-6 h-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-gray-600 text-sm">Assessments</p>
              <p className="text-2xl font-bold">{stats?.assessments?.passed || 0}</p>
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center">
            <div className="bg-orange-100 p-3 rounded-full">
              <FiTrendingUp className="w-6 h-6 text-orange-600" />
            </div>
            <div className="ml-4">
              <p className="text-gray-600 text-sm">Goals</p>
              <p className="text-2xl font-bold">{stats?.goals?.active || 0}</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <h2 className="text-xl font-bold mb-4">Quick Actions</h2>
          <div className="space-y-2">
            <Link to="/goals" className="block p-3 hover:bg-gray-50 rounded">
              Create New Goal
            </Link>
            <Link to="/assessments" className="block p-3 hover:bg-gray-50 rounded">
              Take Assessment
            </Link>
            <Link to="/resources" className="block p-3 hover:bg-gray-50 rounded">
              Browse Resources
            </Link>
          </div>
        </Card>

        <Card>
          <h2 className="text-xl font-bold mb-4">Skill Distribution</h2>
          {stats?.skills?.distribution && Object.keys(stats.skills.distribution).length > 0 ? (
            <div className="space-y-2">
              {Object.entries(stats.skills.distribution).map(([level, count]) => (
                <div key={level} className="flex justify-between">
                  <span>{level}</span>
                  <span className="font-semibold">{count}</span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-600">No skills added yet</p>
          )}
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
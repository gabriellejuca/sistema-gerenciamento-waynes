import React, { useState } from 'react';
import { Lock, Users, Package, AlertCircle, LogOut, Shield } from 'lucide-react';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  
  const [users] = useState([
    { id: 1, username: 'bruce.wayne', password: 'batman123', name: 'Bruce Wayne', role: 'admin', area: 'Todas' },
    { id: 2, username: 'lucius.fox', password: 'tech123', name: 'Lucius Fox', role: 'gerente', area: 'Desenvolvimento' },
    { id: 3, username: 'alfred.p', password: 'butler123', name: 'Alfred Pennyworth', role: 'funcionario', area: 'Segurança' }
  ]);

  const [resources, setResources] = useState([
    { id: 1, name: 'Batmóvel', type: 'Veículo', location: 'Garagem Subterrânea', status: 'Disponível' },
    { id: 2, name: 'Sistema de Vigilância', type: 'Segurança', location: 'Torre Principal', status: 'Ativo' },
    { id: 3, name: 'Computador Central', type: 'Equipamento', location: 'Sala de Controle', status: 'Em Uso' },
    { id: 4, name: 'Gerador de Emergência', type: 'Equipamento', location: 'Subsolo B2', status: 'Disponível' }
  ]);

  const [loginData, setLoginData] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [showAddResource, setShowAddResource] = useState(false);
  const [newResource, setNewResource] = useState({
    name: '', type: 'Equipamento', location: '', status: 'Disponível'
  });

  const handleLogin = (e) => {
    e.preventDefault();
    const user = users.find(u => u.username === loginData.username && u.password === loginData.password);
    
    if (user) {
      setCurrentUser(user);
      setIsLoggedIn(true);
      setError('');
    } else {
      setError('Credenciais inválidas!');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentUser(null);
    setLoginData({ username: '', password: '' });
    setActiveTab('dashboard');
  };

  const handleAddResource = () => {
    if (newResource.name && newResource.location) {
      const resource = {
        id: resources.length + 1,
        ...newResource
      };
      setResources([...resources, resource]);
      setNewResource({ name: '', type: 'Equipamento', location: '', status: 'Disponível' });
      setShowAddResource(false);
    }
  };

  const handleDeleteResource = (id) => {
    setResources(resources.filter(r => r.id !== id));
  };

  const getRoleLabel = (role) => {
    const labels = {
      'admin': 'Administrador',
      'gerente': 'Gerente',
      'funcionario': 'Funcionário'
    };
    return labels[role] || role;
  };

  const getRoleColor = (role) => {
    const colors = {
      'admin': 'bg-red-100 text-red-800',
      'gerente': 'bg-blue-100 text-blue-800',
      'funcionario': 'bg-green-100 text-green-800'
    };
    return colors[role] || 'bg-gray-100 text-gray-800';
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black flex items-center justify-center p-4">
        <div className="bg-white rounded-lg shadow-2xl p-8 w-full max-w-md">
          <div className="text-center mb-8">
            <div className="inline-block p-3 bg-gray-900 rounded-full mb-4">
              <Shield className="w-12 h-12 text-yellow-400" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900">Indústrias Wayne</h1>
            <p className="text-gray-600 mt-2">Sistema de Controle de Acesso</p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Usuário
              </label>
              <input
                type="text"
                value={loginData.username}
                onChange={(e) => setLoginData({...loginData, username: e.target.value})}
                onKeyPress={(e) => e.key === 'Enter' && handleLogin(e)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                placeholder="Digite seu usuário"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Senha
              </label>
              <input
                type="password"
                value={loginData.password}
                onChange={(e) => setLoginData({...loginData, password: e.target.value})}
                onKeyPress={(e) => e.key === 'Enter' && handleLogin(e)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900 focus:border-transparent"
                placeholder="Digite sua senha"
              />
            </div>

            {error && (
              <div className="flex items-center gap-2 text-red-600 text-sm bg-red-50 p-3 rounded-lg">
                <AlertCircle className="w-4 h-4" />
                {error}
              </div>
            )}

            <button
              onClick={handleLogin}
              className="w-full bg-gray-900 text-white py-3 rounded-lg hover:bg-gray-800 transition-colors font-medium flex items-center justify-center gap-2"
            >
              <Lock className="w-4 h-4" />
              Entrar no Sistema
            </button>
          </div>

          <div className="mt-6 p-4 bg-gray-50 rounded-lg">
            <p className="text-xs text-gray-600 font-semibold mb-2">Credenciais de Teste:</p>
            <p className="text-xs text-gray-500">Admin: bruce.wayne / batman123</p>
            <p className="text-xs text-gray-500">Gerente: lucius.fox / tech123</p>
            <p className="text-xs text-gray-500">Func.: alfred.p / butler123</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-gray-900 text-white shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <Shield className="w-8 h-8 text-yellow-400" />
              <div>
                <h1 className="text-xl font-bold">Indústrias Wayne</h1>
                <p className="text-sm text-gray-400">Sistema de Controle</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="font-medium">{currentUser.name}</p>
                <span className={`text-xs px-2 py-1 rounded-full ${getRoleColor(currentUser.role)}`}>
                  {getRoleLabel(currentUser.role)}
                </span>
              </div>
              <button
                onClick={handleLogout}
                className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                Sair
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="bg-white border-b">
        <div className="container mx-auto px-4">
          <div className="flex gap-1">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`px-6 py-3 font-medium transition-colors ${
                activeTab === 'dashboard' 
                  ? 'border-b-2 border-gray-900 text-gray-900' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Dashboard
            </button>
            <button
              onClick={() => setActiveTab('users')}
              className={`px-6 py-3 font-medium transition-colors ${
                activeTab === 'users' 
                  ? 'border-b-2 border-gray-900 text-gray-900' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Usuários
            </button>
            <button
              onClick={() => setActiveTab('resources')}
              className={`px-6 py-3 font-medium transition-colors ${
                activeTab === 'resources' 
                  ? 'border-b-2 border-gray-900 text-gray-900' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Recursos
            </button>
          </div>
        </div>
      </div>

      <main className="container mx-auto px-4 py-8">
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm">Total de Usuários</p>
                    <p className="text-3xl font-bold text-gray-900">{users.length}</p>
                  </div>
                  <Users className="w-12 h-12 text-blue-500" />
                </div>
              </div>

              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm">Total de Recursos</p>
                    <p className="text-3xl font-bold text-gray-900">{resources.length}</p>
                  </div>
                  <Package className="w-12 h-12 text-green-500" />
                </div>
              </div>

              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm">Área de Acesso</p>
                    <p className="text-xl font-bold text-gray-900">{currentUser.area}</p>
                  </div>
                  <Lock className="w-12 h-12 text-yellow-500" />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Bem-vindo, {currentUser.name}!</h2>
              <p className="text-gray-600">
                Você está conectado como <span className="font-semibold">{getRoleLabel(currentUser.role)}</span>.
                Use o menu acima para navegar pelas funcionalidades do sistema.
              </p>
            </div>
          </div>
        )}

        {activeTab === 'users' && (
          <div className="bg-white rounded-lg shadow">
            <div className="p-6 border-b">
              <h2 className="text-xl font-bold text-gray-900">Gerenciamento de Usuários</h2>
            </div>
            <div className="p-6">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-4 font-semibold text-gray-700">Nome</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-700">Usuário</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-700">Cargo</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-700">Área de Acesso</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((user) => (
                      <tr key={user.id} className="border-b hover:bg-gray-50">
                        <td className="py-3 px-4">{user.name}</td>
                        <td className="py-3 px-4 text-gray-600">{user.username}</td>
                        <td className="py-3 px-4">
                          <span className={`px-3 py-1 rounded-full text-sm ${getRoleColor(user.role)}`}>
                            {getRoleLabel(user.role)}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-gray-600">{user.area}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'resources' && (
          <div className="space-y-6">
            {(currentUser.role === 'admin' || currentUser.role === 'gerente') && (
              <div className="flex justify-end">
                <button
                  onClick={() => setShowAddResource(!showAddResource)}
                  className="bg-gray-900 text-white px-6 py-2 rounded-lg hover:bg-gray-800 transition-colors"
                >
                  {showAddResource ? 'Cancelar' : 'Adicionar Recurso'}
                </button>
              </div>
            )}

            {showAddResource && (
              <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Novo Recurso</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Nome</label>
                    <input
                      type="text"
                      value={newResource.name}
                      onChange={(e) => setNewResource({...newResource, name: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Tipo</label>
                    <select
                      value={newResource.type}
                      onChange={(e) => setNewResource({...newResource, type: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900"
                    >
                      <option>Equipamento</option>
                      <option>Veículo</option>
                      <option>Segurança</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Localização</label>
                    <input
                      type="text"
                      value={newResource.location}
                      onChange={(e) => setNewResource({...newResource, location: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
                    <select
                      value={newResource.status}
                      onChange={(e) => setNewResource({...newResource, status: e.target.value})}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-gray-900"
                    >
                      <option>Disponível</option>
                      <option>Em Uso</option>
                      <option>Manutenção</option>
                      <option>Ativo</option>
                    </select>
                  </div>
                  <div className="md:col-span-2">
                    <button
                      onClick={handleAddResource}
                      className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition-colors"
                    >
                      Adicionar Recurso
                    </button>
                  </div>
                </div>
              </div>
            )}

            <div className="bg-white rounded-lg shadow">
              <div className="p-6 border-b">
                <h2 className="text-xl font-bold text-gray-900">Inventário de Recursos</h2>
              </div>
              <div className="p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {resources.map((resource) => (
                    <div key={resource.id} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h3 className="font-bold text-gray-900">{resource.name}</h3>
                          <p className="text-sm text-gray-600">{resource.type}</p>
                        </div>
                        {(currentUser.role === 'admin' || currentUser.role === 'gerente') && (
                          <button
                            onClick={() => handleDeleteResource(resource.id)}
                            className="text-red-600 hover:text-red-800 text-sm"
                          >
                            Remover
                          </button>
                        )}
                      </div>
                      <div className="space-y-1">
                        <p className="text-sm text-gray-600">
                          <span className="font-medium">Local:</span> {resource.location}
                        </p>
                        <p className="text-sm">
                          <span className="font-medium">Status:</span>{' '}
                          <span className={`px-2 py-1 rounded text-xs ${
                            resource.status === 'Disponível' ? 'bg-green-100 text-green-800' :
                            resource.status === 'Em Uso' ? 'bg-blue-100 text-blue-800' :
                            resource.status === 'Ativo' ? 'bg-green-100 text-green-800' :
                            'bg-yellow-100 text-yellow-800'
                          }`}>
                            {resource.status}
                          </span>
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
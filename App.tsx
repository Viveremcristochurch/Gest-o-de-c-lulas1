
import React, { useState, useEffect } from 'react';
import Login from './pages/Login';
import Layout from './components/Layout';
import LeaderDashboard from './pages/LeaderDashboard';
import AdminDashboard from './pages/AdminDashboard';
import CellConfirmation from './pages/CellConfirmation';
import { UserRole, Cell, Report, Share, Baptism, AppNotification, Goal } from './types';
import { INITIAL_CELLS } from './constants';

const App: React.FC = () => {
  const [cells, setCells] = useState<Cell[]>(INITIAL_CELLS);
  const [authState, setAuthState] = useState<{
    role: UserRole;
    cell: Cell | null;
    isAuthenticated: boolean;
    isConfirmed: boolean;
  }>({
    role: null,
    cell: null,
    isAuthenticated: false,
    isConfirmed: false,
  });

  const [activeTab, setActiveTab] = useState('cadastrar');
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  
  const [reports, setReports] = useState<Report[]>([
    { 
      id: 'r1', 
      cellId: '1', 
      cellName: 'Visão de Águia (Fabiana)', 
      date: '2024-03-20', 
      attendance: 12, 
      visitors: 2, 
      conversions: 1,
      weeklyVisits: 2,
      firstTimeVisitorsCount: 0,
      childrenCount: 0,
      kidsOffering: 0,
      offering: 50, 
      summary: 'Reunião abençoada com foco em Mateus 28.',
      isLate: false
    }
  ]);

  const [shares, setShares] = useState<Share[]>([
    { 
      id: 's1', 
      title: 'Estudo: O Fruto do Espírito', 
      description: 'Material base para a célula desta semana.', 
      date: '2024-03-18', 
      fileUrl: '#' 
    }
  ]);

  const [baptisms, setBaptisms] = useState<Baptism[]>([]);
  const [goals, setGoals] = useState<Goal[]>([]);

  // Lógica de identificação de relatórios atrasados
  useEffect(() => {
    if (!authState.isAuthenticated) return;

    const checkLateReports = () => {
      const today = new Date();
      const dayMap: { [key: string]: number } = {
        'Domingo': 0, 'Segunda-Feira': 1, 'Terça-Feira': 2, 'Quarta-Feira': 3,
        'Quinta-Feira': 4, 'Sexta-Feira': 5, 'Sábado': 6
      };

      cells.forEach(cell => {
        const cellDayName = cell.day.split(' ')[0].trim();
        const meetingDayIndex = dayMap[cellDayName];
        if (meetingDayIndex === undefined) return;

        // Encontra a data do último encontro (no passado ou hoje)
        const lastMeetingDate = new Date(today);
        let diff = today.getDay() - meetingDayIndex;
        if (diff < 0) diff += 7;
        lastMeetingDate.setDate(today.getDate() - diff);
        lastMeetingDate.setHours(0, 0, 0, 0);

        const dateStr = lastMeetingDate.toISOString().split('T')[0];
        
        // Regra: Atrasado se passou mais de 1 dia completo (ex: Encontro Quinta, Atrasado no Sábado)
        const timeDiff = today.getTime() - lastMeetingDate.getTime();
        const daysPassed = timeDiff / (1000 * 60 * 60 * 24);

        if (daysPassed >= 2) {
          const hasReport = reports.some(r => r.cellId === cell.id && r.date === dateStr);
          
          if (!hasReport) {
            const notifTitle = `Relatório Pendente: ${cell.name}`;
            const notifMsg = `O relatório do encontro de ${cellDayName} (${new Date(dateStr + 'T12:00:00').toLocaleDateString()}) está em atraso.`;
            
            // Evita duplicatas nas notificações
            const alreadyNotified = notifications.some(n => n.title === notifTitle && n.message === notifMsg);
            if (!alreadyNotified) {
              // Passamos o telefone do líder para permitir a cobrança
              addNotification(notifTitle, notifMsg, 'late', cell.phone, cell.id);
            }
          }
        }
      });
    };

    checkLateReports();
  }, [reports, cells, authState.isAuthenticated]);

  useEffect(() => {
    if (authState.role === 'admin') {
      setActiveTab('admin-relatorios');
    } else if (authState.role === 'leader') {
      setActiveTab('cadastrar');
    }
  }, [authState.role]);

  const addNotification = (title: string, message: string, type: 'visitor' | 'late' | 'event' | 'info' | 'notice', visitorPhone?: string, cellId?: string) => {
    const newNotif: AppNotification = {
      id: Math.random().toString(36).substr(2, 9),
      title,
      message,
      date: new Date().toISOString(),
      isRead: false,
      type,
      visitorPhone,
      cellId
    };
    setNotifications(prev => [newNotif, ...prev]);
  };

  const markNotifRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n));
  };

  const deleteNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const handleLogin = (role: UserRole, cell: Cell | null) => {
    setAuthState({ 
      role, 
      cell, 
      isAuthenticated: true, 
      isConfirmed: role === 'admin' 
    });
  };

  const handleConfirmCell = () => {
    setAuthState(prev => ({ ...prev, isConfirmed: true }));
  };

  const handleBackToLogin = () => {
    setAuthState({ role: null, cell: null, isAuthenticated: false, isConfirmed: false });
  };

  const handleLogout = () => {
    setAuthState({ role: null, cell: null, isAuthenticated: false, isConfirmed: false });
  };

  const handleUpdateCell = (updatedCell: Cell) => {
    setCells(prev => prev.map(c => c.id === updatedCell.id ? updatedCell : c));
    if (authState.cell?.id === updatedCell.id) {
       setAuthState(prev => ({ ...prev, cell: updatedCell }));
    }
  };

  const handleAddCell = (newCell: Omit<Cell, 'id'>) => {
    const cell: Cell = {
      ...newCell,
      id: Math.random().toString(36).substr(2, 9),
    };
    setCells(prev => [...prev, cell]);
  };

  const handleDeleteCell = (id: string) => {
    setCells(prev => prev.filter(c => c.id !== id));
    setReports(prev => prev.filter(r => r.cellId !== id));
  };

  const handleAddReport = (newReport: Omit<Report, 'id'>) => {
    const report: Report = {
      ...newReport,
      id: Math.random().toString(36).substr(2, 9),
    };
    
    if (report.isLate) {
      addNotification('Relatório Enviado', `O relatório da célula ${report.cellName} foi enviado fora do dia previsto.`, 'late', undefined, report.cellId);
    }

    if (report.firstTimeVisitorsCount > 0 && report.firstTimeVisitorsList && report.firstTimeVisitorsList.length > 0) {
      report.firstTimeVisitorsList.forEach(v => {
        if (v.name) {
          addNotification('Novo Visitante!', `${v.name} visitou a célula ${report.cellName}.`, 'visitor', v.phone, report.cellId);
        }
      });
    }

    if (report.conversions > 0) {
      addNotification('Vidas Salvas!', `A célula ${report.cellName} registrou ${report.conversions} novas conversões! Glória a Deus!`, 'info', undefined, report.cellId);
    }

    setReports([report, ...reports]);
  };

  const handleUpdateReport = (updatedReport: Report) => {
    setReports(prev => prev.map(r => r.id === updatedReport.id ? updatedReport : r));
  };

  const handleDeleteReport = (id: string) => {
    setReports(prev => prev.filter(r => r.id !== id));
  };

  const handleAddShare = (newShare: Omit<Share, 'id'>) => {
    const share: Share = {
      ...newShare,
      id: Math.random().toString(36).substr(2, 9),
    };
    setShares([share, ...shares]);
  };

  const handleDeleteShare = (id: string) => {
    setShares(prev => prev.filter(s => s.id !== id));
  };

  const handleAddBaptism = (newBaptism: Omit<Baptism, 'id'>) => {
    const baptism: Baptism = {
      ...newBaptism,
      id: Math.random().toString(36).substr(2, 9),
    };
    setBaptisms([baptism, ...baptisms]);
  };

  const handleAddGoal = (newGoal: Omit<Goal, 'id'>) => {
    const goal: Goal = {
      ...newGoal,
      id: Math.random().toString(36).substr(2, 9),
    };
    setGoals(prev => [goal, ...prev]);
  };

  const handleUpdateGoal = (updatedGoal: Goal) => {
    setGoals(prev => prev.map(g => g.id === updatedGoal.id ? updatedGoal : g));
  };

  const handleDeleteGoal = (id: string) => {
    setGoals(prev => prev.filter(g => g.id !== id));
  };

  if (!authState.isAuthenticated) {
    return <Login onLogin={handleLogin} cells={cells} />;
  }

  if (authState.role === 'leader' && authState.cell && !authState.isConfirmed) {
    return <CellConfirmation cell={authState.cell} onConfirm={handleConfirmCell} onBack={handleBackToLogin} />;
  }

  return (
    <Layout 
      role={authState.role} 
      onLogout={handleLogout} 
      activeTab={activeTab} 
      setActiveTab={setActiveTab}
      cellName={authState.cell?.name}
      cellId={authState.cell?.id}
      leaderPhoto={authState.cell?.leaderPhoto}
      notifications={notifications}
      onMarkAsRead={markNotifRead}
      onDeleteNotification={deleteNotification}
    >
      {authState.role === 'leader' && authState.cell && (
        <LeaderDashboard 
          cell={authState.cell} 
          reports={reports} 
          shares={shares} 
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          onAddReport={handleAddReport}
          onUpdateReport={handleUpdateReport}
          onDeleteReport={handleDeleteReport}
          onNotify={addNotification}
        />
      )}
      {authState.role === 'admin' && (
        <AdminDashboard 
          cells={cells} 
          reports={reports} 
          shares={shares} 
          baptisms={baptisms}
          goals={goals}
          activeTab={activeTab}
          onAddShare={handleAddShare}
          onDeleteShare={handleDeleteShare}
          onAddBaptism={handleAddBaptism}
          onDeleteReport={handleDeleteReport}
          onUpdateCell={handleUpdateCell}
          onAddCell={handleAddCell}
          onDeleteCell={handleDeleteCell}
          onAddGoal={handleAddGoal}
          onUpdateGoal={handleUpdateGoal}
          onDeleteGoal={handleDeleteGoal}
          onNotify={addNotification}
        />
      )}
    </Layout>
  );
};

export default App;

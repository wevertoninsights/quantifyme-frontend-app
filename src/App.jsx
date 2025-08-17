import React, { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { BarChart3, Upload, FileText, Settings, ArrowLeft } from 'lucide-react';
import { Toaster } from '@/components/ui/sonner';
import Dashboard from './components/Dashboard';
import DataUpload from './components/DataUpload';
import ReportManager from './components/ReportManager';
import './App.css';

function App() {
  const [selectedReportId, setSelectedReportId] = useState(null);
  const [activeTab, setActiveTab] = useState('reports');

  const handleReportSelected = (reportId) => {
    setSelectedReportId(reportId);
    setActiveTab('dashboard');
  };

  const handleDataUploaded = () => {
    // Força atualização do dashboard quando dados são carregados
    if (selectedReportId) {
      // Trigger refresh do dashboard
      window.location.reload();
    }
  };

  const goBackToReports = () => {
    setSelectedReportId(null);
    setActiveTab('reports');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <BarChart3 className="h-8 w-8 text-blue-600 mr-3" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">QuantifyMe</h1>
                <p className="text-sm text-gray-500">Personal Analytics Dashboard</p>
              </div>
            </div>
            {selectedReportId && (
              <div className="flex items-center space-x-4">
                <Badge variant="outline">
                  Relatório ID: {selectedReportId}
                </Badge>
                <Button variant="outline" onClick={goBackToReports}>
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Voltar aos Relatórios
                </Button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {!selectedReportId ? (
          <ReportManager onReportSelected={handleReportSelected} />
        ) : (
          <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="dashboard" className="flex items-center">
                <BarChart3 className="mr-2 h-4 w-4" />
                Dashboard
              </TabsTrigger>
              <TabsTrigger value="upload" className="flex items-center">
                <Upload className="mr-2 h-4 w-4" />
                Upload de Dados
              </TabsTrigger>
              <TabsTrigger value="settings" className="flex items-center">
                <Settings className="mr-2 h-4 w-4" />
                Configurações
              </TabsTrigger>
            </TabsList>

            <TabsContent value="dashboard" className="space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h2 className="text-2xl font-bold">Dashboard Analytics</h2>
                  <p className="text-muted-foreground">
                    Visualize seus dados de tempo, finanças e KPIs
                  </p>
                </div>
              </div>
              <Dashboard reportId={selectedReportId} />
            </TabsContent>

            <TabsContent value="upload" className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold">Upload de Dados</h2>
                <p className="text-muted-foreground">
                  Adicione dados de tempo e financeiros ao seu relatório
                </p>
              </div>
              <DataUpload 
                reportId={selectedReportId} 
                onDataUploaded={handleDataUploaded}
              />
            </TabsContent>

            <TabsContent value="settings" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Settings className="mr-2 h-5 w-5" />
                    Configurações
                  </CardTitle>
                  <CardDescription>
                    Configure suas preferências e parâmetros do sistema
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 bg-blue-50 rounded-lg">
                      <h3 className="font-semibold text-blue-900">Sobre o QuantifyMe</h3>
                      <p className="text-blue-700 text-sm mt-2">
                        Sistema de Personal Analytics desenvolvido para automatizar a análise 
                        de dados pessoais de médicos emergencistas/intensivistas.
                      </p>
                    </div>
                    
                    <div className="p-4 bg-green-50 rounded-lg">
                      <h3 className="font-semibold text-green-900">Funcionalidades</h3>
                      <ul className="text-green-700 text-sm mt-2 space-y-1">
                        <li>• Extração automática de dados de PDFs do Mobills</li>
                        <li>• Cálculo automático de KPIs e métricas</li>
                        <li>• Dashboard interativo com gráficos</li>
                        <li>• Análise de tempo e produtividade</li>
                        <li>• Alertas automáticos baseados em thresholds</li>
                      </ul>
                    </div>

                    <div className="p-4 bg-yellow-50 rounded-lg">
                      <h3 className="font-semibold text-yellow-900">Como usar</h3>
                      <ol className="text-yellow-700 text-sm mt-2 space-y-1">
                        <li>1. Crie um novo relatório mensal</li>
                        <li>2. Faça upload do PDF do Mobills ou adicione dados manualmente</li>
                        <li>3. Adicione dados de tempo por categoria</li>
                        <li>4. Calcule os KPIs e visualize no dashboard</li>
                      </ol>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        )}
      </main>

      <Toaster />
    </div>
  );
}

export default App;

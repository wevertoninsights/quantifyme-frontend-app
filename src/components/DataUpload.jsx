import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Upload, Plus, Trash2, FileText, Calendar } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const DataUpload = ({ reportId, onDataUploaded }) => {
  const [loading, setLoading] = useState(false);
  const [timeData, setTimeData] = useState([]);
  const [financialData, setFinancialData] = useState([]);
  const { toast } = useToast();

  const TIME_CATEGORIES = {
    'plantao_hec': 'Plantões HEC',
    'plantao_hrec': 'Plantões HREC',
    'pericia': 'Perícia',
    'administracao_empresa': 'Administração Empresa',
    'atendimento_domiciliar': 'Atendimento Domiciliar',
    'deslocamento': 'Deslocamento',
    'sono': 'Sono',
    'familia': 'Família',
    'lazer': 'Lazer',
    'estudo': 'Estudo',
    'tarefas_domesticas': 'Tarefas Domésticas',
    'outros': 'Outros'
  };

  const FINANCIAL_CATEGORIES = {
    receita: {
      'salario_hec': 'Salário HEC',
      'salario_hrec': 'Salário HREC',
      'pericia': 'Perícia',
      'atendimento_domiciliar': 'Atendimento Domiciliar',
      'outros': 'Outros'
    },
    despesa: {
      'moradia': 'Moradia',
      'saude': 'Saúde',
      'educacao': 'Educação',
      'mercado': 'Mercado',
      'automovel': 'Automóvel',
      'lazer': 'Lazer',
      'outros': 'Outros'
    }
  };

  const addTimeEntry = () => {
    setTimeData([...timeData, { category: '', hours: 0, quantity: 0 }]);
  };

  const removeTimeEntry = (index) => {
    setTimeData(timeData.filter((_, i) => i !== index));
  };

  const updateTimeEntry = (index, field, value) => {
    const updated = [...timeData];
    updated[index][field] = value;
    setTimeData(updated);
  };

  const addFinancialEntry = (type) => {
    setFinancialData([...financialData, { type, category: '', amount: 0, description: '' }]);
  };

  const removeFinancialEntry = (index) => {
    setFinancialData(financialData.filter((_, i) => i !== index));
  };

  const updateFinancialEntry = (index, field, value) => {
    const updated = [...financialData];
    updated[index][field] = value;
    setFinancialData(updated);
  };

  const handlePDFUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('file', file);
    formData.append('report_id', reportId);

    try {
      setLoading(true);
      const response = await fetch('/api/upload-pdf', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();
      
      if (data.success) {
        toast({
          title: "Sucesso",
          description: "PDF processado com sucesso!",
        });
        onDataUploaded && onDataUploaded();
      } else {
        toast({
          title: "Erro",
          description: data.error || "Erro ao processar PDF",
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Erro",
        description: "Erro ao fazer upload do PDF",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const saveTimeData = async () => {
    try {
      setLoading(true);
      const response = await fetch(`/api/reports/${reportId}/time-data`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          report_id: reportId,
          time_data: timeData,
        }),
      });

      const data = await response.json();
      
      if (data.success) {
        toast({
          title: "Sucesso",
          description: "Dados de tempo salvos com sucesso!",
        });
        onDataUploaded && onDataUploaded();
      } else {
        toast({
          title: "Erro",
          description: data.error || "Erro ao salvar dados de tempo",
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Erro",
        description: "Erro ao salvar dados de tempo",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const saveFinancialData = async () => {
    try {
      setLoading(true);
      const response = await fetch(`/api/reports/${reportId}/financial-data`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          report_id: reportId,
          financial_data: financialData,
        }),
      });

      const data = await response.json();
      
      if (data.success) {
        toast({
          title: "Sucesso",
          description: "Dados financeiros salvos com sucesso!",
        });
        onDataUploaded && onDataUploaded();
      } else {
        toast({
          title: "Erro",
          description: data.error || "Erro ao salvar dados financeiros",
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Erro",
        description: "Erro ao salvar dados financeiros",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const calculateKPIs = async () => {
    try {
      setLoading(true);
      const response = await fetch(`/api/reports/${reportId}/calculate-kpis`, {
        method: 'POST',
      });

      const data = await response.json();
      
      if (data.success) {
        toast({
          title: "Sucesso",
          description: "KPIs calculados com sucesso!",
        });
        onDataUploaded && onDataUploaded();
      } else {
        toast({
          title: "Erro",
          description: data.error || "Erro ao calcular KPIs",
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Erro",
        description: "Erro ao calcular KPIs",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <Tabs defaultValue="pdf" className="space-y-4">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="pdf">Upload PDF</TabsTrigger>
          <TabsTrigger value="time">Dados de Tempo</TabsTrigger>
          <TabsTrigger value="financial">Dados Financeiros</TabsTrigger>
        </TabsList>

        <TabsContent value="pdf">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <FileText className="mr-2 h-5 w-5" />
                Upload de PDF do Mobills
              </CardTitle>
              <CardDescription>
                Faça upload do relatório PDF do Mobills para extração automática de dados financeiros
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                <Upload className="mx-auto h-12 w-12 text-gray-400" />
                <div className="mt-4">
                  <Label htmlFor="pdf-upload" className="cursor-pointer">
                    <span className="mt-2 block text-sm font-medium text-gray-900">
                      Clique para fazer upload ou arraste o arquivo aqui
                    </span>
                    <Input
                      id="pdf-upload"
                      type="file"
                      accept=".pdf"
                      onChange={handlePDFUpload}
                      className="hidden"
                    />
                  </Label>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="time">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Calendar className="mr-2 h-5 w-5" />
                Dados de Tempo
              </CardTitle>
              <CardDescription>
                Adicione manualmente os dados de tempo por categoria
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {timeData.map((entry, index) => (
                <div key={index} className="grid grid-cols-1 md:grid-cols-4 gap-4 p-4 border rounded-lg">
                  <div>
                    <Label>Categoria</Label>
                    <Select
                      value={entry.category}
                      onValueChange={(value) => updateTimeEntry(index, 'category', value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Selecione..." />
                      </SelectTrigger>
                      <SelectContent>
                        {Object.entries(TIME_CATEGORIES).map(([key, label]) => (
                          <SelectItem key={key} value={key}>{label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Horas</Label>
                    <Input
                      type="number"
                      value={entry.hours}
                      onChange={(e) => updateTimeEntry(index, 'hours', parseFloat(e.target.value) || 0)}
                      placeholder="0"
                    />
                  </div>
                  <div>
                    <Label>Quantidade</Label>
                    <Input
                      type="number"
                      value={entry.quantity}
                      onChange={(e) => updateTimeEntry(index, 'quantity', parseInt(e.target.value) || 0)}
                      placeholder="0"
                    />
                  </div>
                  <div className="flex items-end">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => removeTimeEntry(index)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
              
              <div className="flex space-x-2">
                <Button onClick={addTimeEntry} variant="outline">
                  <Plus className="mr-2 h-4 w-4" />
                  Adicionar Entrada
                </Button>
                <Button onClick={saveTimeData} disabled={loading || timeData.length === 0}>
                  Salvar Dados de Tempo
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="financial">
          <Card>
            <CardHeader>
              <CardTitle>Dados Financeiros</CardTitle>
              <CardDescription>
                Adicione manualmente receitas e despesas
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {financialData.map((entry, index) => (
                <div key={index} className="grid grid-cols-1 md:grid-cols-5 gap-4 p-4 border rounded-lg">
                  <div>
                    <Label>Tipo</Label>
                    <Select
                      value={entry.type}
                      onValueChange={(value) => updateFinancialEntry(index, 'type', value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Tipo..." />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="receita">Receita</SelectItem>
                        <SelectItem value="despesa">Despesa</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Categoria</Label>
                    <Select
                      value={entry.category}
                      onValueChange={(value) => updateFinancialEntry(index, 'category', value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Categoria..." />
                      </SelectTrigger>
                      <SelectContent>
                        {entry.type && FINANCIAL_CATEGORIES[entry.type] && 
                          Object.entries(FINANCIAL_CATEGORIES[entry.type]).map(([key, label]) => (
                            <SelectItem key={key} value={key}>{label}</SelectItem>
                          ))
                        }
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Valor (R$)</Label>
                    <Input
                      type="number"
                      step="0.01"
                      value={entry.amount}
                      onChange={(e) => updateFinancialEntry(index, 'amount', parseFloat(e.target.value) || 0)}
                      placeholder="0.00"
                    />
                  </div>
                  <div>
                    <Label>Descrição</Label>
                    <Input
                      value={entry.description}
                      onChange={(e) => updateFinancialEntry(index, 'description', e.target.value)}
                      placeholder="Opcional..."
                    />
                  </div>
                  <div className="flex items-end">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => removeFinancialEntry(index)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
              
              <div className="flex space-x-2">
                <Button onClick={() => addFinancialEntry('receita')} variant="outline">
                  <Plus className="mr-2 h-4 w-4" />
                  Adicionar Receita
                </Button>
                <Button onClick={() => addFinancialEntry('despesa')} variant="outline">
                  <Plus className="mr-2 h-4 w-4" />
                  Adicionar Despesa
                </Button>
                <Button onClick={saveFinancialData} disabled={loading || financialData.length === 0}>
                  Salvar Dados Financeiros
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Botão para calcular KPIs */}
      <Card>
        <CardHeader>
          <CardTitle>Processar Dados</CardTitle>
          <CardDescription>
            Após adicionar os dados, calcule os KPIs e métricas
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button onClick={calculateKPIs} disabled={loading} className="w-full">
            Calcular KPIs e Atualizar Dashboard
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default DataUpload;


import { useState, useEffect } from "react";
import api from "../api/api";
import { useNavigate, useParams } from "react-router-dom";
import {
  Container, TextField, Button, Typography, Stack, Paper, Alert
} from "@mui/material";
import SaveIcon from "@mui/icons-material/Save";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

function FormProduto() {
  const [nome, setNome] = useState("");
  const [preco, setPreco] = useState("");
  const [quantidade, setQuantidade] = useState("");
  const [observacao, setObservacao] = useState("");
  const [sucesso, setSucesso] = useState(false);
  const [erro, setErro] = useState(false);

  const navigate = useNavigate();
  const { id } = useParams();

  useEffect(() => {
    if (id) {
      api.get(`/produtos/${id}`)
        .then((res) => {
          const p = res.data;
          setNome(p.nome || "");
          setPreco(p.valor || "");
          setQuantidade(p.quantidadeEstoque || "");
          setObservacao(p.observacao || "");
        })
        .catch(() => setErro(true));
    }
  }, [id]);

  async function salvar(e) {
    e.preventDefault();
    const produto = {
      nome,
      valor: Number(preco),
      quantidadeEstoque: Number(quantidade),
      observacao,
    };
    try {
      if (id) {
        await api.put(`/produtos/${id}`, produto);
      } else {
        await api.post("/produtos", produto);
      }
      setSucesso(true);
      setTimeout(() => navigate("/"), 1500);
    } catch {
      setErro(true);
    }
  }

  return (
    <Container maxWidth="sm" sx={{ mt: 4 }}>
      <Paper elevation={4} sx={{ p: 4, borderRadius: 3, borderTop: "4px solid #1565c0" }}>
        <Typography variant="h5" fontWeight="bold" color="#1565c0" mb={3}>
          {id ? "✏️ Editar Produto" : "➕ Novo Produto"}
        </Typography>

        {sucesso && <Alert severity="success" sx={{ mb: 2 }}>Produto salvo com sucesso! Redirecionando...</Alert>}
        {erro && <Alert severity="error" sx={{ mb: 2 }}>Erro ao salvar produto. Tente novamente.</Alert>}

        <form onSubmit={salvar}>
          <Stack spacing={2}>
            <TextField label="Nome do Produto" value={nome} onChange={(e) => setNome(e.target.value)} required fullWidth />
            <TextField label="Preço (R$)" type="number" value={preco} onChange={(e) => setPreco(e.target.value)} required fullWidth />
            <TextField label="Quantidade em Estoque" type="number" value={quantidade} onChange={(e) => setQuantidade(e.target.value)} required fullWidth />
            <TextField label="Observação" value={observacao} onChange={(e) => setObservacao(e.target.value)} fullWidth />

            <Button type="submit" variant="contained" startIcon={<SaveIcon />} sx={{ backgroundColor: "#1565c0", py: 1.5 }}>
              {id ? "Atualizar Produto" : "Salvar Produto"}
            </Button>
            <Button variant="outlined" startIcon={<ArrowBackIcon />} onClick={() => navigate("/")} sx={{ borderColor: "#1565c0", color: "#1565c0" }}>
              Voltar
            </Button>
          </Stack>
        </form>
      </Paper>
    </Container>
  );
}

export default FormProduto;
import { useEffect, useState } from "react";
import api from "../api/api";
import { useNavigate } from "react-router-dom";
import {
  Container, Typography, Button, Card, CardContent,
  CardActions, Grid, Chip, Box, Alert
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

function Home() {
  const [produtos, setProdutos] = useState([]);
  const [erro, setErro] = useState(false);
  const navigate = useNavigate();

  async function carregarProdutos() {
    try {
      const resposta = await api.get("/produtos");
      setProdutos(resposta.data);
      setErro(false);
    } catch (e) {
      setErro(true);
    }
  }

  useEffect(() => {
    carregarProdutos();
  }, []);

  async function excluir(id) {
    if (!window.confirm("Deseja excluir este produto?")) return;
    try {
      await api.delete(`/produtos/${id}`);
      carregarProdutos();
    } catch (e) {
      alert("Erro ao excluir produto.");
    }
  }

  return (
    <Container sx={{ mt: 4 }}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4" fontWeight="bold" color="#1565c0">
          Produtos
        </Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => navigate("/novo")}
          sx={{ backgroundColor: "#1565c0" }}
        >
          Novo Produto
        </Button>
      </Box>

      {erro && (
        <Alert severity="error" sx={{ mb: 2 }}>
          Não foi possível conectar à API. Verifique se o backend está rodando na porta 3400.
        </Alert>
      )}

      {!erro && produtos.length === 0 && (
        <Typography color="text.secondary" textAlign="center" mt={5}>
          Nenhum produto cadastrado ainda.
        </Typography>
      )}

      <Grid container spacing={3}>
        {produtos.map((produto) => (
          <Grid item xs={12} sm={6} md={4} key={produto.id}>
            <Card elevation={3} sx={{ borderRadius: 3, borderTop: "4px solid #1565c0" }}>
              <CardContent>
                <Typography variant="h6" fontWeight="bold" gutterBottom>
                  {produto.nome}
                </Typography>
                <Typography color="text.secondary">
                  💰 R$ {Number(produto.valor || 0).toFixed(2)}
                </Typography>
                <Typography color="text.secondary">
                  📦 Estoque: {produto.quantidadeEstoque ?? 0}
                </Typography>
                {produto.observacao && (
                  <Chip
                    label={produto.observacao}
                    size="small"
                    sx={{ mt: 1, backgroundColor: "#e3f2fd", color: "#1565c0" }}
                  />
                )}
              </CardContent>
              <CardActions sx={{ justifyContent: "flex-end", px: 2, pb: 2 }}>
                <Button
                  size="small"
                  startIcon={<EditIcon />}
                  variant="outlined"
                  onClick={() => navigate(`/editar/${produto.id}`)}
                  sx={{ borderColor: "#1565c0", color: "#1565c0" }}
                >
                  Editar
                </Button>
                <Button
                  size="small"
                  startIcon={<DeleteIcon />}
                  variant="outlined"
                  color="error"
                  onClick={() => excluir(produto.id)}
                >
                  Excluir
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}

export default Home;
import { Container, Typography, Paper, Box, Chip, Stack } from "@mui/material";
import CodeIcon from "@mui/icons-material/Code";

function Sobre() {
  const tecnologias = ["React", "Node.js", "Express", "Axios", "Material UI", "React Router"];

  return (
    <Container maxWidth="md" sx={{ mt: 4 }}>
      <Paper elevation={4} sx={{ p: 4, borderRadius: 3, borderTop: "4px solid #1565c0" }}>
        <Box display="flex" alignItems="center" gap={1} mb={2}>
          <CodeIcon sx={{ color: "#1565c0", fontSize: 32 }} />
          <Typography variant="h4" fontWeight="bold" color="#1565c0">
            Sobre o Projeto
          </Typography>
        </Box>

        <Typography paragraph>
          Este é um sistema de controle de produtos desenvolvido com <strong>React</strong> no
          front-end e <strong>Node.js</strong> no back-end.
        </Typography>
        <Typography paragraph>
          A aplicação permite cadastrar, listar, editar e excluir produtos,
          simulando um ambiente real de CRUD com navegação SPA.
        </Typography>
        <Typography variant="h6" fontWeight="bold" mt={2} mb={1} color="#1565c0">
          🛠️ Tecnologias utilizadas:
        </Typography>
        <Stack direction="row" flexWrap="wrap" gap={1}>
          {tecnologias.map((tec) => (
            <Chip key={tec} label={tec} sx={{ backgroundColor: "#e3f2fd", color: "#1565c0", fontWeight: "bold" }} />
          ))}
        </Stack>
      </Paper>
    </Container>
  );
}

export default Sobre;
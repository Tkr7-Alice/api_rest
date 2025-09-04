# MVP — API REST de Pagamentos (escopo mínimo)

**Propósito:** validar a arquitetura e os fluxos principais (health, CRUD básico, integração PayPal Orders v2).

## Endpoints mínimos

### 1) Health
- **GET /health**
- **Descrição:** retorna status da API.
- **Resposta esperada (200):**
  ```json
  { "status": "ok", "timestamp": "2025-09-03T..." }

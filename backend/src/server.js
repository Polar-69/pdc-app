require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const db = require('./models');
const authRoutes = require('./routes/auth.routes');
const clienteRoutes = require('./routes/cliente.routes');
const produtoRoutes = require('./routes/produto.routes');
const pedidoRoutes = require('./routes/pedido.routes');
const formaPagamentoRoutes = require('./routes/formaPagamento.routes');

const app = express();

// Detailed request logging
app.use((req, res, next) => {
  const start = Date.now();
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  console.log('Request Headers:', req.headers);
  if (req.body && Object.keys(req.body).length > 0) {
    console.log('Request Body:', req.body);
  }

  // Log response
  res.on('finish', () => {
    const duration = Date.now() - start;
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url} - ${res.statusCode} (${duration}ms)`);
  });

  next();
});

// Set timeout configurations
app.use((req, res, next) => {
  res.setTimeout(30000, () => {
    console.error('Request timeout');
    res.status(408).send('Request timeout');
  });
  next();
});

// Security middleware
app.use(helmet());

// Logging middleware
app.use(morgan('dev'));

// Configure CORS
app.use(cors({
  origin: ['http://localhost:4200', 'http://frontend:4200', 'http://localhost:3000', 'http://localhost:8080'],
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS', 'PATCH'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With', 'Accept'],
  exposedHeaders: ['Content-Range', 'X-Content-Range'],
  credentials: true,
  maxAge: 86400 // 24 horas
}));

// Body parser middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Response formatter middleware
app.use((req, res, next) => {
  res.success = (data, message = 'Success', statusCode = 200) => {
    return res.status(statusCode).json({
      success: true,
      message,
      data
    });
  };

  res.error = (message = 'Error', statusCode = 400, errors = null) => {
    return res.status(statusCode).json({
      success: false,
      message,
      errors
    });
  };

  next();
});

// Root route
app.get('/', (req, res) => {
  res.json({
    message: 'PDC API Server',
    version: '1.0.0',
    endpoints: {
      health: '/health',
      auth: {
        empresaLogin: '/api/auth/empresa/login',
        empresaCadastro: '/api/auth/empresa/cadastro',
        clienteLogin: '/api/auth/cliente/login',
        clienteCadastro: '/api/auth/cliente/cadastro'
      },
      clientes: {
        list: '/api/clientes',
        create: '/api/clientes',
        get: '/api/clientes/:id',
        update: '/api/clientes/:id',
        delete: '/api/clientes/:id'
      },
      produtos: {
        publico: {
          cardapio: '/api/produtos/cardapio/:empresaId',
          ofertas: '/api/produtos/ofertas/:empresaId'
        },
        empresa: {
          list: '/api/produtos',
          create: '/api/produtos',
          get: '/api/produtos/:id',
          update: '/api/produtos/:id',
          delete: '/api/produtos/:id'
        }
      },
      pedidos: {
        empresa: {
          list: '/api/pedidos',
          get: '/api/pedidos/:id',
          updateStatus: '/api/pedidos/:id/status'
        },
        cliente: {
          list: '/api/pedidos/cliente/meus-pedidos',
          create: '/api/pedidos'
        }
      }
    }
  });
});

// Health check route
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', message: 'Server is running' });
});

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/clientes', clienteRoutes);
app.use('/api/produtos', produtoRoutes);
app.use('/api/pedidos', pedidoRoutes);
app.use('/api/formas-pagamento', formaPagamentoRoutes);

// Validation error handling
app.use((err, req, res, next) => {
  if (err.name === 'ValidationError') {
    return res.error('Erro de validação', 400, err.errors);
  }
  next(err);
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.error(
    'Internal Server Error',
    500,
    process.env.NODE_ENV === 'development' ? err.message : undefined
  );
});

const PORT = process.env.PORT || 3000;

// Sync database and start server
(async () => {
  try {
    await db.sequelize.authenticate();
    console.log('Database connection has been established successfully.');
    await db.sequelize.sync(); // Use { force: true } para resetar tabelas
    app.listen(PORT, '0.0.0.0', () => {
      console.log(`Server is running on port ${PORT}`);
      console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
    });
  } catch (error) {
    console.error('Unable to connect to the database:', error);
    process.exit(1);
  }
})(); 
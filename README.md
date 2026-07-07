# Hospital Management System (HMS)

A comprehensive, integrated software platform for managing administrative, clinical, financial, and operational processes of hospitals and healthcare facilities.

## 🏥 Features

### Core Modules
- **Patient Management** - Registration, demographics, medical history, document uploads
- **Doctor & Staff Management** - Profiles, scheduling, payroll, performance evaluation
- **Appointment Scheduling** - Doctor-wise scheduling, availability management, notifications
- **Electronic Medical Records (EMR)** - Diagnosis, treatment plans, prescriptions, allergy records
- **Pharmacy Management** - Medicine inventory, supplier management, stock alerts
- **Laboratory Management** - Test requests, result entry, report generation
- **Billing & Insurance** - Invoice generation, payment processing, insurance claims
- **Reporting & Analytics** - Revenue reports, patient statistics, doctor performance

### Security & Compliance
- Role-Based Access Control (RBAC)
- HTTPS encryption
- HIPAA/GDPR compliance ready
- Audit trails and logging
- Two-factor authentication (2FA)
- Data backup solutions

## 🛠️ Tech Stack

| Component | Technology |
|-----------|-----------|
| **Frontend** | React.js + Redux Toolkit + Tailwind CSS |
| **Backend** | Node.js + Express.js |
| **Database** | PostgreSQL |
| **Authentication** | JWT + bcrypt |
| **API Documentation** | Swagger/OpenAPI |
| **Containerization** | Docker & Docker Compose |
| **Testing** | Jest + React Testing Library |

## 📋 System Requirements

- Node.js >= 16.x
- PostgreSQL >= 12.x
- Docker & Docker Compose (optional)
- 2GB+ RAM
- Modern web browser (Chrome, Firefox, Safari, Edge)

## 🚀 Quick Start

### Prerequisites
```bash
# Install Node.js from https://nodejs.org/
# Install PostgreSQL from https://www.postgresql.org/download/
# Install Docker from https://www.docker.com/products/docker-desktop/
```

### Local Development Setup

1. **Clone the repository**
```bash
git clone https://github.com/amsubzero7-cloud/hospital-management-system.git
cd hospital-management-system
```

2. **Install dependencies**
```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
cd ..
```

3. **Set up environment variables**
```bash
# Backend environment
cp backend/.env.example backend/.env
# Edit backend/.env with your database credentials

# Frontend environment
cp frontend/.env.example frontend/.env
```

4. **Initialize the database**
```bash
cd backend
npm run migrate
npm run seed  # Optional: Load sample data
cd ..
```

5. **Start the application**

**Option A: Local Development**
```bash
# Terminal 1 - Start backend (runs on http://localhost:5000)
cd backend
npm run dev

# Terminal 2 - Start frontend (runs on http://localhost:3000)
cd frontend
npm start
```

**Option B: Docker Compose**
```bash
docker-compose up -d
# Frontend: http://localhost:3000
# Backend: http://localhost:5000
# API Docs: http://localhost:5000/api/docs
```

## 📚 API Documentation

Once the backend is running, access the interactive API documentation:
- **Swagger UI**: http://localhost:5000/api/docs
- **ReDoc**: http://localhost:5000/api/redoc

### Key Endpoints

#### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `POST /api/auth/refresh` - Refresh token
- `POST /api/auth/forgot-password` - Password reset

#### Patients
- `GET /api/patients` - List all patients
- `POST /api/patients` - Register new patient
- `GET /api/patients/:id` - Get patient details
- `PUT /api/patients/:id` - Update patient
- `DELETE /api/patients/:id` - Delete patient

#### Appointments
- `GET /api/appointments` - List appointments
- `POST /api/appointments` - Book appointment
- `PUT /api/appointments/:id` - Reschedule
- `DELETE /api/appointments/:id` - Cancel

#### Doctors
- `GET /api/doctors` - List doctors
- `GET /api/doctors/:id/schedule` - Get availability
- `GET /api/doctors/:id/patients` - Get assigned patients

#### Medical Records
- `GET /api/medical-records/:patientId` - Get EMR
- `POST /api/medical-records` - Create EMR
- `PUT /api/medical-records/:id` - Update diagnosis/treatment

#### Pharmacy
- `GET /api/pharmacy/medicines` - List medicines
- `POST /api/pharmacy/dispense` - Dispense medicine
- `GET /api/pharmacy/inventory` - Check stock

#### Billing
- `POST /api/billing/invoice` - Generate invoice
- `POST /api/billing/payment` - Process payment
- `GET /api/billing/reports` - Get billing reports

#### Reports
- `GET /api/reports/revenue` - Revenue analytics
- `GET /api/reports/patients` - Patient statistics
- `GET /api/reports/doctors` - Doctor performance
- `GET /api/reports/inventory` - Inventory usage

## 👥 Default Test Credentials

```
Admin User:
- Username: admin
- Password: admin123

Doctor User:
- Username: doctor1
- Password: password123

Patient User:
- Username: patient1
- Password: password123

Receptionist User:
- Username: receptionist1
- Password: password123
```

## 📁 Project Structure

```
hospital-management-system/
├── backend/
│   ├── src/
│   │   ├── config/          # Database, JWT, mail config
│   │   ├── controllers/      # API request handlers
│   │   ├── models/           # Database schemas
│   │   ├── routes/           # API endpoints
│   │   ├── middleware/       # Auth, validation, error handling
│   │   ├── services/         # Business logic
│   │   ├── utils/            # Helper functions
│   │   ├── migrations/       # Database migrations
│   │   ├── seeds/            # Sample data
│   │   └── app.js            # Express app setup
│   ├── .env.example
│   ├── package.json
│   └── server.js             # Server entry point
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/       # Reusable React components
│   │   ├── pages/            # Page components
│   │   ├── store/            # Redux store
│   │   ├── services/         # API calls
│   │   ├── hooks/            # Custom React hooks
│   │   ├── utils/            # Utilities
│   │   ├── styles/           # Global styles
│   │   └── App.js            # Root component
│   ├── .env.example
│   ├── package.json
│   └── index.js              # Entry point
├── docker-compose.yml        # Multi-container setup
├── Dockerfile                # Container configuration
└── README.md
```

## 🔐 Security Features

- ✅ Password hashing with bcrypt
- ✅ JWT-based authentication
- ✅ Role-Based Access Control (RBAC)
- ✅ HTTPS/TLS encryption
- ✅ SQL injection prevention (parameterized queries)
- ✅ XSS protection
- ✅ CSRF protection
- ✅ Rate limiting
- ✅ Audit logging
- ✅ Data encryption at rest and in transit

## 📊 Database Schema

Key tables:
- `users` - User accounts
- `roles` - User roles (Admin, Doctor, Patient, etc.)
- `patients` - Patient information
- `doctors` - Doctor profiles
- `appointments` - Appointment records
- `medical_records` - EMR data
- `prescriptions` - Medicine prescriptions
- `medicines` - Pharmacy inventory
- `bills` - Billing records
- `payments` - Payment transactions
- `lab_tests` - Laboratory tests
- `staff` - Staff management
- `audit_logs` - System audit trails

## 🧪 Testing

```bash
# Run backend tests
cd backend
npm test

# Run frontend tests
cd ../frontend
npm test

# Run integration tests
cd ../backend
npm run test:integration
```

## 📱 Roles & Permissions

| Role | Permissions |
|------|-----------|
| **Admin** | Full system access, user management, configuration |
| **Doctor** | View patients, update EMR, prescribe medicine, request tests |
| **Nurse** | View patients, update vitals, record observations |
| **Receptionist** | Patient registration, appointment scheduling |
| **Pharmacist** | Manage inventory, dispense medicine, view prescriptions |
| **Lab Technician** | Perform tests, upload results |
| **Accountant** | Generate bills, process payments, financial reports |
| **Patient** | View own records, book appointments, view reports |

## 🚀 Deployment

### Docker Deployment
```bash
docker-compose up -d
```

### Production Build
```bash
# Backend
cd backend
npm run build

# Frontend
cd ../frontend
npm run build
```

### Environment Configuration
Create `.env` files with production values for:
- Database credentials
- JWT secret key
- Mail service credentials
- API keys
- Server URLs

## 📝 Logging & Monitoring

- Application logs stored in `logs/` directory
- Audit trails for all critical operations
- Performance monitoring available
- Error tracking and reporting

## 🤝 Contributing

1. Create a feature branch: `git checkout -b feature/your-feature`
2. Commit changes: `git commit -am 'Add new feature'`
3. Push to branch: `git push origin feature/your-feature`
4. Submit pull request

## 📄 License

This project is licensed under the MIT License - see LICENSE file for details.

## 🆘 Support & Documentation

- 📖 **Full Documentation**: See `docs/` folder
- 🐛 **Report Issues**: GitHub Issues
- 💬 **Discussions**: GitHub Discussions
- 📧 **Email Support**: support@hospitalmanagementsystem.com

## 🗺️ Future Enhancements

- [ ] Mobile application (React Native)
- [ ] Telemedicine integration
- [ ] AI-based diagnostics
- [ ] Patient portal
- [ ] IoT device integration
- [ ] Advanced analytics dashboard
- [ ] Multi-language support

## 👨‍💻 Author

**Kibwika N Bashir**

---

**Built with ❤️ for healthcare professionals**

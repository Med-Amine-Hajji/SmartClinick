import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { SignupComponent } from './signup/signup.component';
import { HomeComponent } from './home/home.component';
import { DoctorSignupComponent } from './doctor-signup/doctor-signup.component';
import { DoctorComponent } from './doctor/doctor.component';
import { AppointmentComponent } from './appointment/appointment.component';
import { DoctorProfileComponent } from './doctor-profile/doctor-profile.component';
import { UpdateUserComponent } from './update-user/update-user.component';
import { AllDoctorsComponent } from './admin/doctorsComponent/allDoctors/all-doctors/all-doctors.component';
import { AllAppointmentsComponent } from './admin/doctorsComponent/allAppointments/all-appointments/all-appointments.component';
import { PatientAppointmentsComponent } from './patient/myAppointments/patient-appointments/patient-appointments.component';
import { AboutComponent } from './about/about/about.component';
import { AllPatientsComponent } from './admin/patientComponents/all-patients/all-patients.component';
import { MedicalFileComponent } from './medical-file/medical-file.component';
import { MyPatientsComponent } from './my-patients/my-patients.component';
import { ChartsComponent } from './admin/charts/charts.component';

import { AllPharmaciesComponent } from './admin/all-pharmacies/all-pharmacies.component';







const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'login', component: LoginComponent },
  { path: 'signup', component: SignupComponent },
  { path: 'doctor-signup', component: DoctorSignupComponent },
  { path: 'doctor', component: DoctorComponent },
  { path: 'all-Doctors', component: AppointmentComponent },
  { path: 'docprofile/:id', component: DoctorProfileComponent },
  { path: 'update-user/:id', component: UpdateUserComponent },
  { path: 'admin/docs', component: AllDoctorsComponent },
  { path: 'admin/patients', component: AllPatientsComponent },
  { path: 'admin/pharmacies', component: AllPharmaciesComponent },
  { path: 'docs/allapointments/:id', component: AllAppointmentsComponent },
  { path: 'medical-file/:patientId/:doctorId', component: MedicalFileComponent },
  { path: 'mypatients', component: MyPatientsComponent },
  { path: 'charts', component: ChartsComponent },
  {
    path: 'patient/allapointments/:id',
    component: PatientAppointmentsComponent,
  },
  { path: 'aboutus', component: AboutComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}

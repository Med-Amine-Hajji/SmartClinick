import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { DemoAngularMaterialModule } from './DemoAngularMaterialModule';
import { LoginComponent } from './login/login.component';
import { SignupComponent } from './signup/signup.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { HomeComponent } from './home/home.component';
import { DoctorSignupComponent } from './doctor-signup/doctor-signup.component';
import { DoctorComponent } from './doctor/doctor.component';
import { AppointmentComponent } from './appointment/appointment.component';
import { DoctorProfileComponent } from './doctor-profile/doctor-profile.component';
import { UpdateUserComponent } from './update-user/update-user.component';
import { SidebarComponent } from './sidebar/sidebar.component';
import { AllDoctorsComponent } from './admin/doctorsComponent/allDoctors/all-doctors/all-doctors.component';
import { AllAppointmentsComponent } from './admin/doctorsComponent/allAppointments/all-appointments/all-appointments.component';
import { PatientAppointmentsComponent } from './patient/myAppointments/patient-appointments/patient-appointments.component';
import { DocSidebarComponent } from './docSide/doc-sidebar/doc-sidebar.component';
import { AboutComponent } from './about/about/about.component';
import { PatientSidebarComponent } from './patSide/patient-sidebar/patient-sidebar.component';
import { AllPatientsComponent } from './admin/patientComponents/all-patients/all-patients.component';
import { MedicalFileComponent } from './medical-file/medical-file.component';
import { MyPatientsComponent } from './my-patients/my-patients.component';
import { ChartsComponent } from './admin/charts/charts.component';
import { NgChartsModule } from 'ng2-charts';
import { FullCalendarModule } from '@fullcalendar/angular';
import { AllPharmaciesComponent } from './admin/all-pharmacies/all-pharmacies.component';
import { TestCodesComponent } from './test-codes/test-codes.component';
import { FooterComponent } from './footer/footer.component';

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    SignupComponent,
    HomeComponent,
    DoctorSignupComponent,
    DoctorComponent,
    AppointmentComponent,
    DoctorProfileComponent,
    UpdateUserComponent,
    SidebarComponent,
    AllDoctorsComponent,
    AllAppointmentsComponent,
    PatientAppointmentsComponent,
    DocSidebarComponent,
    AboutComponent,
    PatientSidebarComponent,
    AllPatientsComponent,
    MedicalFileComponent,
    MyPatientsComponent,
    ChartsComponent,
    AllPharmaciesComponent,

    TestCodesComponent,
    FooterComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    DemoAngularMaterialModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
    CommonModule,
    NgChartsModule,
    FullCalendarModule,
  ],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}

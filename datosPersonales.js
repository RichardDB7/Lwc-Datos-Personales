/**
 * @description : Javascript padre para servicios por marca SAE - IDAT & ZEGEL
 * @author Bluetech
 * @group InLearning
 * @last modified on  : 12-02-2025
 * @last modified by  : Ricardo Diaz
 * Modifications Log:
 * Ver   Date         Author          Modification
 * 1.0   13-10-2024   Ricardo Diaz    Creación de la clase.
 * 1.1   14-05-2025   Ricardo Diaz    Refactorización.
 */
import { LightningElement, track, api } from 'lwc';
import { ShowToastEvent } from 'lightning/platformShowToastEvent';
/**
 * Endpoints para ZEGEL
 */
import getNotasZegel from '@salesforce/apex/IL_GetDataNoteZEGEL.getDatosNotas';
import getPagosZegel from '@salesforce/apex/IL_GetPaidDataZEGEL.getPaidData';
import getHorariosZegel from '@salesforce/apex/IL_GetTimeDataZEGEL.getDatosHorarios';
import getDatosPersonalesZegel from '@salesforce/apex/IL_GetObtainPersonalDataZEGEL.getDatosPersonales';
import getAsistenciasZegel from '@salesforce/apex/IL_GetDataAssistanceZEGEL.getAsistencias';
import getDocumentsZegel from '@salesforce/apex/IL_ObtenerDocumentosZEGEL.obtenerRegistroDocumentos';
import getRegistrationZegel from '@salesforce/apex/IL_GetObtainRegistrationZEGEL.callout';
import obtenerDetalleMatriculaZegel from '@salesforce/apex/IL_ObtenerDetalleMatriculaZEGEL.obtenerDetalleMatricula';
import getDatosTramitesZegel from '@salesforce/apex/IL_GetTramitesDataZEGEL.getDatosTramites';
import getSituacionAcademicaZegel from '@salesforce/apex/IL_GetSituacionAcademicaZEGEL.getDatosSituacionAcademica';
/**
 * Endpoints para IDAT
 */
import getNotasIdat from '@salesforce/apex/IL_GetDataNoteIDAT.getDatosNotas';
import getPagosIdat from '@salesforce/apex/IL_GetPaidDataIDAT.getPaidData';
import getHorariosIdat from '@salesforce/apex/IL_GetTimeDataIDAT.getDatosHorarios';
import getDatosPersonalesIdat from '@salesforce/apex/IL_GetObtainPersonalDataIDAT.getDatosPersonales';
import getAsistenciasIdat from '@salesforce/apex/IL_GetDataAssistanceIDAT.getAsistencias';
import getDocumentsIdat from '@salesforce/apex/IL_ObtenerDocumentosIDAT.obtenerRegistroDocumentos';
import getRegistrationIdat from '@salesforce/apex/IL_GetObtainRegistrationIDAT.callout';
import obtenerDetalleMatriculaIdat from '@salesforce/apex/IL_ObtenerDetalleMatriculaIDAT.obtenerDetalleMatricula';
import getDatosTramitesIdat from '@salesforce/apex/IL_GetTramitesDataIDAT.getDatosTramites';
import getSituacionAcademicaIdat from '@salesforce/apex/IL_GetSituacionAcademicaIDAT.getDatosSituacionAcademica';

/**
 * Componente padre que maneja la obtención y visualización de datos personales y académicos
 */
export default class DatosPersonales extends LightningElement {
     /**
     * Atributos públicos recibidos desde el componente padre
     */
    @api dni;
    @api institucion;
    @api idUnidadNegocio;

     /**
     * Variables reactivas para el estado y datos de la interfaz
     */
    @track alumno = {};
    @track notas = [];
    @track asistencias = [];
    @track pagos = [];
    @track horarios = [];
    @track tramites = [];
    @track notasVisible = false;
    @track asistenciasVisible = false;
    @track pagosVisible = false;
    @track horariosVisible = false;
    @track spinnerVisible = false;
    @track examinarVisible = false;
    @track datosVisible = false;
    @track documentosVisible = false;
    @track registroVisible = false;
    @track registro = {};
    @track detalleMatricula = {};
    @track detalleMatriculaVisible = false;
    @track tramitesVisible = false;
    @track situacionAcademicaVisible = false;

      /**
     * Opciones para los select de unidad de negocio 
     */
    unidadNegocioOptions = [
        { label: 'Carreras', value: '1' },
        { label: 'Diplomados/Cursos', value: '2' }
    ];

    /**
     * Opciones disponibles para los selectores de institución
     */
    institucionOptions = [
        { label: 'ZEGEL', value: 'ZEGEL' },
        { label: 'IDAT', value: 'IDAT' }
    ];

    /**
     * Maneja el evento de cambio en el campo DNI
     */
    changeDNI(event) {
        this.dni = event.detail.value;
        console.log('DNI:', this.dni);
    }

    /**
     * Maneja el cambio de la unidad de negocio seleccionada
     */
    handleUnidadNegocioChange(event) {
        this.idUnidadNegocio = event.detail.value;
        console.log('Unidad de Negocio seleccionada:', this.idUnidadNegocio);
    }

    /**
     * Maneja el cambio de la institución seleccionada
     */
    handleInstitucionChange(event) {
        this.institucion = event.detail.value;
        console.log('Institución seleccionada:', this.institucion);
    }
    /**
     * Obtiene los datos personales del alumno desde Apex 
     */
    async getDatos() {
        
        this.datosVisible = ! this.datosVisible;

        if (this.datosVisible) {
            if (!this.dni || this.dni.trim() === '') {
                this.showToast('Advertencia', 'Por favor, ingresa un DNI válido.', 'warning');
                this.datosVisible = false;
                return;
            }
            if (!this.idUnidadNegocio) {
                this.showToast('Advertencia', 'Por favor, selecciona una Unidad de Negocio.', 'warning');
                this.datosVisible = false;
                return;
            }
            if (!this.institucion) {
                this.showToast('Advertencia', 'Por favor, selecciona una Institución.', 'warning');
                this.datosVisible = false;
                return;
            }
    
            this.spinnerVisible = true;
            console.log('Obteniendo datos para el DNI:', this.dni);
            console.log('Unidad de Negocio:', this.idUnidadNegocio);
            console.log('Institución:', this.institucion);

            try {
                let endpoint;
                // Selecciona el endpoint según la institución
                if (this.institucion === 'ZEGEL') {
                    endpoint = getDatosPersonalesZegel;
                } else if (this.institucion === 'IDAT') {
                    endpoint = getDatosPersonalesIdat;
                }
                const datosPersonales = await endpoint({ dni: this.dni, idunidadnegocio: this.idUnidadNegocio });
                if (datosPersonales && datosPersonales.message === 'Éxito') {
                    this.alumno = datosPersonales.results || {};
                    console.log('Datos del alumno asignados:', this.alumno);
                    this.showToast('Éxito', 'Datos personales cargados correctamente.', 'success');
                } else {
                    this.simularDatosAlumno();
                    this.showToast('Información', 'No se encontraron datos personales para el DNI proporcionado.', 'info');
                } 
            } catch (error) {
                console.error('Error en la llamada a Apex:', error);
                this.simularDatosAlumno();
                this.showToast('Error', 'Ocurrió un error al obtener los datos personales.', 'error');
            } finally {
                this.spinnerVisible = false;
            }
        }
    }

    /**
     * Simula datos ficticios para el objeto alumno en caso de error
     */
    simularDatosAlumno() {
        this.alumno = {
            idActor: 'No se ha encontrado Id',
            codigo: 'No se ha encontrado código',
            nombreCompleto: 'No se ha encontrado nombre',
            numeroIdentidad: 'No se ha encontrado numero',
            paterno: 'No se ha encontrado apellido paterno',
            materno: 'No se ha encontrado apellido materno',
            nombres: 'No se ha encontrado nombres',
            correoPersonal: 'No se ha encontrado correo',
            correoInstitucional: 'No se ha encontrado correo institucional',
            telefono: 'No se ha encontrado teléfono',
            fechaNacimiento: 'No se ha encontrado fecha',
            edad: 'No se ha encontrado edad'
        };
    }

     /**
     * Obtiene las notas del alumno
     */
    async getNotas() {
        if (!this.dni || !this.idUnidadNegocio) {
            this.showToast('Error', 'Por favor, ingresa un DNI y selecciona una Unidad de Negocio.', 'error');
            return;
        }

        if (!this.institucion) {
            this.showToast('Advertencia', 'Por favor, selecciona una Institución.', 'warning');
            return;
        }

        this.spinnerVisible = true;
        console.log('Obteniendo notas para el DNI:', this.dni);
        console.log('ID Unidad de Negocio:', this.idUnidadNegocio);
        

        try {
            let endpoint;
            if (this.institucion === 'ZEGEL') {
                endpoint = getNotasZegel;
            } else if (this.institucion === 'IDAT') {
                endpoint = getNotasIdat;
            }
    
            const datosNota = await endpoint({ dni: this.dni, idunidadnegocio: this.idUnidadNegocio });
            console.log('Datos de notas recibidos:', JSON.stringify(datosNota, null, 2));
    
            if (datosNota && datosNota.message === 'Éxito') {
                if (datosNota.results && datosNota.results.length > 0) {
                    if (this.institucion === 'ZEGEL') {
                        this.notas = JSON.parse(JSON.stringify(datosNota.results));
                    } else if (this.institucion === 'IDAT') {
                        this.notas = datosNota.results.map(result => {
                            let notasArray = [];
                            if (Array.isArray(result.datosNota)) {
                                notasArray = result.datosNota.map(nota => ({
                                    CURSO: nota.CURSO || nota.Curso || nota.curso || 'No disponible',
                                    DOCENTE: nota.DOCENTE || nota.Docente || nota.docente || 'No disponible',
                                    PROMEDIO_GENERAL: nota.PROMEDIO_GENERAL || nota.PromedioGeneral || nota.promedioGeneral || 'N/A',
                                    PROMEDIO_CURSO: nota.PROMEDIO_CURSO || nota.PromedioCurso || nota.promedioCurso || 'N/A',
                                    EVALUACION_CONTINUA_1: nota.EVALUACION_CONTINUA_1 || nota.evaluacionContinua1 || 'N/A',
                                    EVALUACION_CONTINUA_2: nota.EVALUACION_CONTINUA_2 || nota.evaluacionContinua2 || 'N/A',
                                    EVALUACION_CONTINUA_3: nota.EVALUACION_CONTINUA_3 || nota.evaluacionContinua3 || 'N/A',
                                    EVALUACION_FINAL: nota.EVALUACION_FINAL || nota.evaluacionFinal || 'N/A',
                                    SUSTITUTORIO: nota.SUSTITUTORIO || nota.sustitutorio || 'N/A',
                                    PROYECTO_1: nota.PROYECTO_1 || nota.proyecto1 || 'N/A',
                                    TRABAJO_ACADEMICO_1: nota.TRABAJO_ACADEMICO_1 || nota.trabajoAcademico1 || 'N/A',
                                    TRABAJO_ACADEMICO_2: nota.TRABAJO_ACADEMICO_2 || nota.trabajoAcademico2 || 'N/A',
                                    ORDEN_MERITO: nota.ORDEN_MERITO || nota.ordenMerito || 'N/A',
                                    CONTROL_LECTURA_1: nota.CONTROL_LECTURA_1 || nota.controlLectura1 || 'N/A'
                                }));
                            }
                            return {
                                periodo: result.periodo || 'No disponible',
                                datosNota: notasArray
                            };
                        });
                    }
                    this.showToast('Éxito', 'Notas cargadas correctamente.', 'success');
                    console.log('Notas en el padre (FINAL):', JSON.stringify(this.notas, null, 2));
                } else {
                    console.log('No se encontraron resultados, asignando lista vacía');
                    this.notas = [];
                    this.showToast('Información', 'No se encontraron notas para el alumno.', 'info');

                }
            } else {
                console.log('Error en la llamada Apex:', datosNota ? datosNota.message : 'sin datos');
                this.showToast('Información', 'No se encontraron notas para el alumno.', 'info');

                this.notas = [];
            }
        } catch (error) {
            console.error('Error al obtener las notas:', error);
            this.notas = [];
            this.showToast('Error', 'Ocurrió un error al obtener las notas.', 'error');
        } finally {
            this.spinnerVisible = false;
            this.notasVisible = true;
        }
    }
     
    /**
     * Asigna una lista de notas simuladas si no se obtienen datos reales
     */
    simularDatos() {
        console.log('Simulando datos predeterminados debido a error o falta de datos');
        this.notas = [{
            periodo: '2024-1',
            datosNota: [
                { Curso: 'No se encontraron cursos', PromedioGeneral: '----' }
            ]
        }];
    }

     /**
     * Obtiene la asistencia académica del alumno
     */
    async getAsistencias() {
        if (!this.dni || !this.idUnidadNegocio) {
            this.showToast('Error', 'Por favor, ingresa un DNI y selecciona una Unidad de Negocio.', 'error');
            return;
        }

        if (!this.institucion) {
            this.showToast('Advertencia', 'Por favor, selecciona una Institución.', 'warning');
            return;
        }
        this.spinnerVisible = true;
        console.log('Obteniendo asistencias para el DNI:', this.dni);
        console.log('ID Unidad de Negocio:', this.idUnidadNegocio);
        try {
            let endpoint;
            if (this.institucion === 'ZEGEL') {
                endpoint = getAsistenciasZegel;
            } else if (this.institucion === 'IDAT') {
                endpoint = getAsistenciasIdat;
            }
            const datosAsistencias = await endpoint({ dni: this.dni, idunidadnegocio: this.idUnidadNegocio });
            console.log('Datos de asistencias recibidos:', JSON.stringify(datosAsistencias));
            if (datosAsistencias.message === 'Éxito') {
                if (Array.isArray(datosAsistencias.results) && datosAsistencias.results.length > 0) {
                    let asistenciasPlanas = [];
                    datosAsistencias.results.forEach(division => {
                        if (division.datosAsistencia && division.datosAsistencia.length > 0) {
                            division.datosAsistencia.forEach(asistencia => {
                                asistenciasPlanas.push({
                                    curso: asistencia.curso || 'No disponible',
                                    docente: asistencia.docente || 'No disponible',
                                    asistencia: asistencia.asistencia || 0,
                                    inasistencia: asistencia.inasistencia || 0,
                                    fechaInasistencia: Array.isArray(asistencia.fechaInasistencia)
                                        ? asistencia.fechaInasistencia.join(', ')
                                        : asistencia.fechaInasistencia || '--/--/----'
                                });
                            });
                        }
                    });
                    this.asistencias = asistenciasPlanas;
                    console.log('Asistencias obtenidas:', this.asistencias);
                } else {
                    console.log('No se encontraron resultados, mostrando datos simulados');
                    this.simularAsistencias();
                }
            } else {
                console.log('Error en la llamada Apex:', datosAsistencias.message);
                this.simularAsistencias();
            }
        } catch (error) {
            console.error('Error al obtener las asistencias:', JSON.stringify(error, Object.getOwnPropertyNames(error)));
            this.simularAsistencias();
        } finally {
            this.spinnerVisible = false;
            this.asistenciasVisible = true;
        }
    }
    /**
     * Simula asistencias por defecto en caso de error o datos vacíos
     */
    simularAsistencias() {
        this.asistencias = [{
            curso: 'No disponible',
            docente: 'No disponible',
            asistencia: 0,
            inasistencia: 0,
            fechaInasistencia: '--/--/----'
        }];
    }

    /**
     * Obtiene la información de pagos del alumno
     */
    async getPagos() {
        if (!this.dni || !this.institucion) {
            this.showToast('Error', 'Por favor, ingresa un DNI y selecciona una Institución.', 'error');
            return;
        }
    
        this.spinnerVisible = true;
    
        try {
            let endpoint = this.institucion === 'ZEGEL' ? getPagosZegel : getPagosIdat;
            const datosPagos = await endpoint({ dni: this.dni, idunidadnegocio: this.idUnidadNegocio });
    
            if (datosPagos && Array.isArray(datosPagos) && datosPagos.length > 0) {
                // El Apex devuelve una lista plana de mapas
                const pagosPlanas = datosPagos.map(pago => ({
                    nombre: pago.nombre || 'N/A',
                    monto: pago.monto ? parseFloat(pago.monto) : 0,
                    montoPagado: pago.montoPagado ? parseFloat(pago.montoPagado) : 0,
                    descuento: pago.descuento || 'Sin Descuento',
                    descuentoDetalle: pago.descuentoDetalle || 'Sin Detalle',
                    estado: pago.estado || 'Desconocido',
                    estadoStyle: (pago.estado?.trim() === 'PENDIENTE')
                        ? 'color: red; font-weight: bold;'
                        : (pago.estado?.trim() === 'COBRADO'
                            ? 'color: green; font-weight: bold;'
                            : ''),
                    fechaEmision: this.convertirFecha(pago.fechaEmision),
                    fechaPago: this.convertirFecha(pago.fechaPago),
                    fechaVencimiento: this.convertirFecha(pago.fechaVencimiento),
                    periodo: pago.periodo || 'Sin Período'
                }));
    
                this.pagos = pagosPlanas;
                this.showToast('Éxito', 'Pagos cargados correctamente.', 'success');
            } else {
                this.simularPagos();
                this.showToast('Información', 'No se encontraron pagos registrados para el alumno.', 'info');
            }
        } catch (error) {
            console.error('Error al obtener los pagos:', error);
            this.simularPagos();
            this.showToast('Error', 'Ocurrió un error al obtener los pagos.', 'error');
        } finally {
            this.spinnerVisible = false;
            this.pagosVisible = true;
        }
    }
    
    
     /**
     * Convierte una fecha en formato DD/MM/YYYY a YYYY-MM-DD
     */
    convertirFecha(fecha) {
        if (fecha) {
            const partes = fecha.split('/');
            if (partes.length === 3) {
                return `${partes[2]}-${partes[1]}-${partes[0]}`;
            }
        }
        return null;
    }
    
    /**
     * Simula pagos para el alumno cuando no se recuperan datos reales
     */
    simularPagos() {
        this.pagos = [{
            nombre: 'Cuota 1',
            monto: 150.75,
            estado: 'COBRADO',
            estadoStyle: 'color: green; font-weight: bold;',
            fechaEmision: '2024-03-01',
            fechaPago: '2024-03-05',
            fechaVencimiento: '2024-03-10',
            periodo: '2024-I'
        }];
        
    }
    
    /**
     * Obtiene los horarios académicos del alumno
     */
    async getHorarios() {
        if (!this.dni || !this.idUnidadNegocio) {
            this.showToast('Error', 'Por favor, ingresa un DNI y selecciona una Unidad de Negocio.', 'error');
            return;
        }
        if (!this.institucion) {
            this.showToast('Advertencia', 'Por favor, selecciona una Institución.', 'warning');
            return;
        }
        this.spinnerVisible = true;
        console.log('Obteniendo horarios para el DNI:', this.dni);
        console.log('Institución:', this.institucion);
        try {
            let endpoint;
            if (this.institucion === 'ZEGEL') {
                endpoint = getHorariosZegel;
            } else if (this.institucion === 'IDAT') {
                endpoint = getHorariosIdat;
            }
            const datosHorarios = await endpoint({ dni: this.dni, idunidadnegocio: this.idUnidadNegocio });
            console.log('Datos completos de horarios recibidos:', JSON.stringify(datosHorarios));
            if (datosHorarios.message && datosHorarios.message === 'Éxito') {
                if (datosHorarios.results && datosHorarios.results.length > 0) {
                    this.horarios = [...datosHorarios.results];
                    console.log('Horarios asignados:', JSON.stringify(this.horarios));
                    this.showToast('Éxito', 'Horarios cargados correctamente.', 'success');

                } else {
                    console.log('No se encontraron horarios, simulando datos');
                    this.simularHorarios();
                    this.showToast('Información', 'No se encontraron horarios para el alumno.', 'info');

                }
            } else {
                console.error('Error en la llamada Apex:', datosHorarios.message);
                this.simularHorarios();
                this.showToast('Información', 'No se encontraron horarios para el alumno.', 'info');

            }
        } catch (error) {
            console.error('Error al obtener los horarios:', JSON.stringify(error));
            this.simularHorarios();
            this.showToast('Error', 'Ocurrió un error al obtener los horarios.', 'error');

        } finally {
            this.spinnerVisible = false;
            this.horariosVisible = true;
        }
    }
    /**
     * Simula horarios académicos cuando no hay datos válidos
     */
    simularHorarios() {
        this.horarios = [{
            periodo: '2024',
            datosHorario: [
                {
                    teacher: 'No disponible',
                    startTime: '--:--',
                    endTime: '--:--',
                    dayName: '--',
                    courseName: 'No disponible',
                    classroom: 'No disponible',
                    modalidad: 'No disponible'
                }
            ]
        }];
    }
    
     /**
     * Cierra todas las secciones visibles de la interfaz
     */
    closeChildren() {
        console.log('Cerrando todas las cards');
        this.notasVisible = false;
        this.asistenciasVisible = false;
        this.pagosVisible = false;
        this.horariosVisible = false;
        this.documentosVisible = false;
        this.registroVisible = false;
        this.detalleMatriculaVisible = false;
        this.tramitesVisible = false;
        this.situacionAcademicaVisible = false;
    }

    /**
     * Obtiene los datos de registro del alumno
     */
    async getRegistration() {
        if (!this.dni || !this.idUnidadNegocio) {
            this.showToast('Error', 'Por favor, ingresa un DNI y selecciona una Unidad de Negocio.', 'error');
            return;
        }
        if (!this.idUnidadNegocio) {
            this.showToast('Advertencia', 'Por favor, selecciona una Unidad de Negocio.', 'warning');
            return;
        }
        this.spinnerVisible = true;
        console.log('Obteniendo datos de registro para el DNI:', this.dni);
        try {
            let endpoint;
            if (this.institucion === 'ZEGEL') {
                endpoint = getRegistrationZegel;
            } else if (this.institucion === 'IDAT') {
                endpoint = getRegistrationIdat;
            }
            const datosRegistro = await endpoint({ dni: this.dni, idunidadnegocio: this.idUnidadNegocio });
            console.log('Datos de registro recibidos:', datosRegistro);
            if (datosRegistro && datosRegistro.message === 'Éxito') {
                if (datosRegistro.results && datosRegistro.results.length > 0) {
                    const division = datosRegistro.results[0].division;
                    const datosMatricula = datosRegistro.results[0].datosMatricula;
                    if (division && datosMatricula && datosMatricula.length > 0) {
                        const matricula = datosMatricula[0];
                        this.registro = {
                            carrera: matricula.carrera || 'No disponible',
                            condicionMatricula: matricula.condicionMatricula || 'No disponible',
                            descuentos: matricula.descuentos || 'No disponible',
                            deudas: matricula.deudas !== undefined ? matricula.deudas : '0',
                            estadoMatricula: matricula.estadoMatricula || 'No disponible',
                            fechaInscripcion: matricula.fechaInscripcion || '--/--/----',
                            fechaMatricula: matricula.fechaMatricula || '--/--/----',
                            periodo: matricula.periodo || 'No disponible',
                            sede: matricula.sede || 'No disponible',
                            semestre: matricula.semestre || 'No disponible',
                            turno: matricula.turno || 'No disponible',
                            division: division || 'No disponible'
                        };
                        this.registroVisible = true;
                        this.showToast('Éxito', 'Datos de registro cargados correctamente.', 'success');

                    } else {
                        console.log('No se encontraron datos de matrícula');
                        this.showToast('Información', 'No se encontraron datos de registro del alumno.', 'info');
                        this.simularRegistro();
                    }
                } else {
                    console.error('Error: No se encontraron resultados en la llamada Apex.');
                    this.showToast('Información', 'No se encontraron datos de registro del alumno.', 'info');
                    this.simularRegistro();
                }
            } else {
                console.error('Error: Respuesta no exitosa. Mensaje:', datosRegistro.message);
                this.showToast('Información', 'No se encontraron datos de registro del alumno.', 'info');
                this.simularRegistro();
            }
        } catch (error) {
            console.error('Error al obtener registro:', error);
            this.showToast('Error', 'Ocurrió un error al obtener los datos de registro.', 'error');
            this.simularRegistro();
        } finally {
            this.spinnerVisible = false;
        }
    }
    /**
     * Simula datos de registro por error o ausencia de datos reales
     */
    simularRegistro() {
        console.log('Simulando datos de registro por error o ausencia de datos');
        this.registro = {
            carrera: 'No encontrado',
            condicionMatricula: 'No encontrado',
            descuentos: 'No encontrado',
            deudas: '0',
            estadoMatricula: 'No encontrado',
            fechaInscripcion: '--/--/----',
            fechaMatricula: '--/--/----',
            periodo: 'No encontrado',
            sede: 'No encontrado',
            semestre: 'No encontrado',
            turno: 'No encontrado',
            division: 'No encontrado'
        };
    }
    /**
     * Obtiene los documentos académicos del alumno
     */
    async getDocuments() {
        if (!this.dni || !this.idUnidadNegocio) {
            this.showToast('Error', 'Por favor, ingresa un DNI y selecciona una Unidad de Negocio.', 'error');
            return;
        }
        if (!this.institucion) {
            this.showToast('Advertencia', 'Por favor, selecciona una Institución.', 'warning');
            return;
        }
        this.spinnerVisible = true;
        try {
            let endpoint;
            if (this.institucion === 'ZEGEL') {
                endpoint = getDocumentsZegel;
            } else if (this.institucion === 'IDAT') {
                endpoint = getDocumentsIdat;
            }
            const response = await endpoint({ dni: this.dni, idUnidadNegocio: this.idUnidadNegocio });
            console.log('Respuesta recibida:', response);
            if (response && response.message === 'Éxito') {
                const documentos = response.results || [];
                if (documentos.length > 0) {
                    this.documentos = documentos;
                    console.log('Documentos asignados:', this.documentos);
                    this.showToast('Éxito', 'Documentos cargados correctamente.', 'success');
                } else {
                    this.documentos = [];
                    this.showToast('Información', 'No se encontraron documentos para mostrar.', 'info');
                }
            } else {
                this.documentos = [];
                this.showToast('Información', 'No se encontraron documentos para mostrar.', 'info');
            }
        } catch (error) {
            console.error('Error en documentos:', error);
            this.showToast('Error', 'Ocurrió un error al obtener documentos reales.', 'error');
        } finally {
            this.spinnerVisible = false;
            this.documentosVisible = true;
        }
    }
     /**
     * Simula documentos cuando no se encuentran registros válidos
     */
    simularDocumentos() {
        console.log('Simulando documentos por error o falta de datos');
        this.documentos = [
            { documento: 'Documento no encontrado', estado: 'No disponible' }
        ];
    }
    /**
     * Obtiene el detalle de matrícula del alumno
     */
    async getDetalleMatricula() {
        if (!this.dni || !this.idUnidadNegocio) {
            this.showToast('Error', 'DNI y Unidad de Negocio son requeridos.', 'error');
            return;
        }
        if (!this.institucion) {
            this.showToast('Advertencia', 'Por favor, selecciona una Institución.', 'warning');
            return;
        }

        this.spinnerVisible = true;
        this.detalleMatriculaVisible = false;
        try {
            let endpoint;
            if (this.institucion === 'ZEGEL') {
                endpoint = obtenerDetalleMatriculaZegel;
            } else if (this.institucion === 'IDAT') {
                endpoint = obtenerDetalleMatriculaIdat;
            }
            const response = await endpoint({ dni: this.dni, institucion: this.institucion, idUnidadNegocio: this.idUnidadNegocio });
            if (response && response.message === 'Éxito') {
                this.detalleMatricula = response.results || {};
                console.log('Detalle matrícula:', response.results);
                this.detalleMatriculaVisible = true;
                this.showToast('Información', 'No se encontraron datos de matrícula.', 'info');

            } else {
                this.detalleMatricula = {};
                this.showToast('Información', 'No se encontraron datos de matrícula.', 'info');             }
        } catch (error) {
            console.error('Error en detalle de matrícula:', error);
        this.detalleMatricula = {};
        this.showToast('Error', 'Ocurrió un error al obtener detalles de matrícula.', 'error');

        } finally {
            this.spinnerVisible = false;
        }
    }
    /**
     * Cierra la sección de detalle de matrícula
     */
    closeDetalleMatricula() {
        this.detalleMatriculaVisible = false;
    }

    /**
     * Obtiene los trámites académicos asociados al alumno
     */
    async getTramites() {
        if (!this.dni || !this.idUnidadNegocio) {
            this.showToast('Error', 'Por favor, ingresa un DNI y selecciona una Unidad de Negocio.', 'error');
            return;
        }

        if (!this.institucion) {
            this.showToast('Advertencia', 'Por favor, selecciona una Institución.', 'warning');
            return;
        }
        this.spinnerVisible = true;
        console.log('Obteniendo trámites para el DNI:', this.dni);
        try {
            let endpoint;
            if (this.institucion === 'ZEGEL') {
                endpoint = getDatosTramitesZegel;
            } else if (this.institucion === 'IDAT') {
                endpoint = getDatosTramitesIdat;
            }
            const datosTramites = await endpoint({ dni: this.dni, idunidadnegocio: this.idUnidadNegocio });
            console.log('Datos de trámites:', datosTramites);
            if (datosTramites.message === 'Éxito') {
                if (datosTramites.results && datosTramites.results.length > 0) {
                    this.tramites = datosTramites.results;
                    console.log('Trámites asignados:', this.tramites);
                    this.showToast('Éxito', 'Trámites cargados correctamente.', 'success');

                } else {
                    console.log('No se encontraron trámites, simulando datos');
                    this.simularTramites();
                    this.showToast('Información', 'No se encontraron trámites para el alumno.', 'info');

                }
            } else {
                console.error('Error en trámites:', datosTramites.message);
                this.simularTramites();
                this.showToast('Información', 'No se encontraron trámites para el alumno.', 'info');

            }
        } catch (error) {
            console.error('Error al obtener trámites:', error);
            this.simularTramites();
            this.showToast('Error', 'Ocurrió un error al obtener los trámites.', 'error');
        } finally {
            this.spinnerVisible = false;
            this.tramitesVisible = true;
        }
    }
    /**
     * Simula trámites cuando no se obtienen datos desde el servidor
     */
    simularTramites() {
        console.log('Simulando trámites por error o falta de datos');
        this.tramites = [
            {
                division: 'No disponible',
                tramites: [
                    {
                        idTramite: 0,
                        nombreTramite: 'No se encontraron trámites',
                        responsableNombre: 'No disponible',
                        carrera: 'No disponible',
                        calificacion: 'No disponible',
                        fechaSolicitud: null,
                        fechaAtencion: null,
                        tieneCosto: false,
                        estadoSolicitud: 'No disponible',
                        esPagado: false,
                        fechaPago: null
                    }
                ]
            }
        ];
    }
    /**
     * Obtiene la situación académica del alumno actual
     */
    async getSituacionAcademica() {
        if (!this.dni || !this.idUnidadNegocio) {
            this.showToast('Error', 'Por favor, ingresa un DNI y selecciona una Unidad de Negocio.', 'error');
            return;
        }
        if (!this.institucion) {
            this.showToast('Advertencia', 'Por favor, selecciona una Institución.', 'warning');
            return;
        }


        this.spinnerVisible = true;
        console.log('Obteniendo situación académica para el DNI:', this.dni);
        try {
            let endpoint;
            if (this.institucion === 'ZEGEL') {
                endpoint = getSituacionAcademicaZegel;
            } else if (this.institucion === 'IDAT') {
                endpoint = getSituacionAcademicaIdat;
            }
            const situacionAcademicaResponse = await endpoint({ dni: this.dni, idUnidadNegocio: this.idUnidadNegocio });
            console.log('Situación académica recibida:', situacionAcademicaResponse);
            if (situacionAcademicaResponse && situacionAcademicaResponse.message === 'Éxito') {
                this.situacionAcademica = situacionAcademicaResponse.results || [];
                this.situacionAcademicaVisible = true;
                console.log('Situación académica asignada:', this.situacionAcademica);
                this.showToast('Éxito', 'Situación académica cargada correctamente.', 'success');

            } else {
                console.error('Error en situación académica:', situacionAcademicaResponse.message);
                this.showToast('Información', 'No se encontraron datos de situación académica.', 'info');
                this.situacionAcademica = [];
            }
        } catch (error) {
            console.error('Error al obtener situación académica:', error);
            this.situacionAcademica = [];
            this.showToast('Error', 'Ocurrió un error al obtener la situación académica.', 'error');
        } finally {
            this.spinnerVisible = false;
        }
    }

    /**
     * Oculta la sección de situación académica
     */
    handleHideSituacionAcademica() {
        this.situacionAcademicaVisible = false;
    }

    /**
     * Cierra la vista de un trámite específico
     */
    closeTramite() {
        this.tramiteVisible = false;
    }

    /**
     * Muestra un toast en pantalla con título, mensaje y variante visual
     */
    showToast(title, message, variant) {
        this.dispatchEvent(new ShowToastEvent({ title: title || 'Información', message, variant }));
    }

    /**
     * Getter para mostrar el nombre completo del alumno o un mensaje alternativo
     */
    get nombreCompleto() {
        return this.alumno && this.alumno.nombreCompleto ? this.alumno.nombreCompleto : 'Nombre no disponible';
    }


  
    
}


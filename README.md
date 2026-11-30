# Savings Bank Manager
<img src="https://github.com/user-attachments/assets/2380f43c-7257-4ee2-8c8f-f042c3380b4b" width="700"/>

## Descripción
El proyecto esta hecho para poder gestionar de mejor manera los ahorros personales o compartidos.

También contamos con un panel en el que se puede ver metricas de las cuentas como los ingresos, retiros, beneficios y prestamos totales, también el porcentaje que llevas y cantidad de dinero para comparar cuan cerca estas de tu objetivo.

El gráfico mensual muestra inicialmente los últimos seis meses. En el selector se pueden elegir los meses recientes y los meses anteriores que tengan movimientos, incluso de distintos años.

* ### Ahorros personales
  Los ahorros personales son más faciles de llevar, ya que son ahorros que se controlan por uno mismo. Con nuestra aplicación web se podrá tener registrado los ingresos y retiros de dinero.
  
* ### Ahorros compartidos
  Uno de los objetivos pricipales de nuestra aplicación web es que se pueden crear cuentas de ahorros compartidas con la cantidad de personas que se desee, con esto quiero decir que se pueden hacer movimientos de ingresos o retiros entre varias personas a la vez en tiempo real.

También se pueden realizar prestamos en la cuenta compartida, con esto quiero decir que tenemos un apartado en el que se muestran los prestamos pendientes de pagar y los pagados, también se puede ver los prestamos de los otros miembros de la cuenta. 

Desde «Cuentas de ahorro» puedes salir de una cuenta compartida sin eliminarla para los demás titulares. Si eres el único titular, puedes eliminarla definitivamente junto con sus movimientos y préstamos, siempre que no haya préstamos pendientes. Ambas acciones requieren confirmación.

Estas comprobaciones se realizan en la aplicación. Para protegerlas frente a clientes modificados, la configuración de Firebase debe autorizar únicamente a los titulares y aplicar las condiciones de salida y eliminación en el servidor.

## ¿Como descargar el proyecto?

Para poder descargarlo tendremos que poner en nuestro CLI el comando:
```
git clone https://github.com/jago0710/savings-manager-deploy.git
```
Para entrar en el proyecto utilizamos el siguiente comando:
```
cd savings-manager-deploy
```
Para abrir en nuestro VS Code ejecutamos el siguiente comando:
```
code .
```

## ¿Como ejecutar el proyecto?

> [!IMPORTANT]
> Para que el proyecto te funcione también tienes que enlazar tu firebase con tus credenciales en las variables de entorno.

**Antes de ejecutar el proyecto tendremos que descargar la dependencias para que pueda funcionar correctamente.**

Para descargar las dependencias ejecutaremos en la terminal en el VS Code lo siguiente:

```
npm install
```

Una vez de descarguen todas las dependencias podremos ejecutar el proyecto con el siguiente comando:

```
npm run dev
```

Nos responderá con un link al que tendremos que presionar para que nos redirija a la aplicación web.


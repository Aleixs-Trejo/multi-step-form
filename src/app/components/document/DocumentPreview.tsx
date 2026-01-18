'use client';

import { MultiStepForm } from "@/interfaces";
import { useFormStore } from "@/store";

export default function DocumentPreview() {
  const { multiStepForm } = useFormStore();
  const empty = "_________";

  const getCurrencySymbol = (currency: MultiStepForm['currency']) => {
    switch(currency) {
      case 'PEN': return 'S/';
      case 'USD': return '$';
      case 'EUR': return '€';
      default: return '';
    }
  };

  const getPaymentMethod = (method: MultiStepForm['howPay']) => {
    switch(method) {
      case 'cash': return 'efectivo';
      case 'bank': return 'transferencia bancaria';
      case 'other': return 'otro medio de pago';
      default: return empty;
    }
  };

  return (
    <div className="w-full bg-white rounded-lg shadow-md p-4 md:p-8 lg:p-12 mx-auto text-black text-sm leading-relaxed">
      
      {/* TÍTULO */}
      <h1 className="text-2xl md:text-3xl font-bold text-center mb-8 uppercase">
        Contrato de Arrendamiento de Inmueble
      </h1>

      {/* COMPARECENCIA */}
      <section className="mb-6">
        <p className="text-justify mb-4">
          Conste por el presente documento el <strong>CONTRATO DE ARRENDAMIENTO</strong> que celebran, de una parte{" "}
          <strong className="uppercase">{multiStepForm.fullNameTenant || empty}</strong>, identificado con DNI N° {empty}, 
          con domicilio en {empty}, a quien en adelante se le denominará <strong>EL ARRENDADOR</strong>; 
          y de la otra parte{" "}
          <strong className="uppercase">{multiStepForm.fullNameCustomer || empty}</strong>, identificado con DNI N° {empty}, 
          con domicilio en {empty}, a quien en adelante se le denominará <strong>EL ARRENDATARIO</strong>; 
          en los términos y condiciones siguientes:
        </p>
      </section>

      {/* CLÁUSULA PRIMERA - OBJETO DEL CONTRATO */}
      <section className="mb-6">
        <h2 className="font-bold mb-2">PRIMERA: OBJETO DEL CONTRATO</h2>
        <p className="text-justify">
          Por el presente contrato, <strong>EL ARRENDADOR</strong> se obliga a ceder el uso y disfrute del inmueble 
          ubicado en <strong>{multiStepForm.referenceHouse || empty}</strong>, 
          con un área aproximada de <strong>{multiStepForm.meters || empty} m²</strong>, 
          el cual se describe como: <em>{multiStepForm.descriptionHouse || empty}</em>
          {multiStepForm.furnished && <span>, encontrándose el inmueble <strong>amoblado</strong></span>}.
        </p>
      </section>

      {/* CLÁUSULA SEGUNDA - PLAZO */}
      <section className="mb-6">
        <h2 className="font-bold mb-2">SEGUNDA: PLAZO DEL ARRENDAMIENTO</h2>
        <p className="text-justify">
          El plazo del presente contrato es de <strong>{multiStepForm.duration || empty}</strong>, 
          iniciando el <strong>{multiStepForm.dateInitial || empty}</strong>. 
          Al vencimiento del plazo establecido, el contrato quedará resuelto de pleno derecho, sin necesidad de 
          declaración judicial, quedando obligado <strong>EL ARRENDATARIO</strong> a entregar el inmueble en las 
          mismas condiciones en que lo recibió.
        </p>
      </section>

      {/* CLÁUSULA TERCERA - RENTA */}
      <section className="mb-6">
        <h2 className="font-bold mb-2">TERCERA: RENTA MENSUAL</h2>
        <p className="text-justify mb-2">
          <strong>EL ARRENDATARIO</strong> se obliga a pagar a <strong>EL ARRENDADOR</strong> la suma de{" "}
          <strong>{getCurrencySymbol(multiStepForm.currency)} {multiStepForm.amount || empty}</strong>{" "}
          ({multiStepForm.currency || empty}) mensuales, por concepto de renta, 
          por adelantado, dentro de los primeros cinco (5) días de cada mes.
        </p>
        <p className="text-justify">
          El pago de la renta se realizará mediante <strong>{getPaymentMethod(multiStepForm.howPay)}</strong>
          {multiStepForm.howPay === 'bank' && multiStepForm.bankName && (
            <span>
              {" "}a la cuenta del <strong>{multiStepForm.bankName}</strong>, 
              N° <strong>{multiStepForm.bankAccount || empty}</strong>, 
              a nombre de <strong>{multiStepForm.bankHolder || empty}</strong>
            </span>
          )}
          {multiStepForm.howPay === 'other' && multiStepForm.otherPayment && (
            <span>: <em>{multiStepForm.otherPayment}</em></span>
          )}.
        </p>
      </section>

      {/* CLÁUSULA CUARTA - SERVICIOS */}
      <section className="mb-6">
        <h2 className="font-bold mb-2">CUARTA: SERVICIOS PÚBLICOS Y GASTOS</h2>
        <p className="text-justify">
          {multiStepForm.includeServices ? (
            <>
              La renta mensual <strong>INCLUYE</strong> el pago de servicios públicos (agua, luz, gas, internet, etc.). 
              Cualquier exceso en el consumo o servicios adicionales serán asumidos por <strong>EL ARRENDATARIO</strong>.
            </>
          ) : (
            <>
              <strong>EL ARRENDATARIO</strong> se compromete a pagar directamente todos los servicios públicos 
              del inmueble arrendado, incluyendo agua, luz, gas, teléfono, internet, cable y cualquier otro servicio 
              que se genere durante la vigencia del contrato.
            </>
          )}
        </p>
      </section>

      {/* CLÁUSULA QUINTA - GARANTÍA */}
      {multiStepForm.guarantee && (
        <section className="mb-6">
          <h2 className="font-bold mb-2">QUINTA: GARANTÍA DE ARRENDAMIENTO</h2>
          <p className="text-justify">
            <strong>EL ARRENDATARIO</strong> se obliga a entregar a <strong>EL ARRENDADOR</strong>, 
            al momento de la firma del presente contrato, la suma equivalente a{" "}
            <strong>{multiStepForm.guaranteeMonth === 'one' ? 'un (1) mes' : 'dos (2) meses'}</strong>{" "}
            de renta, es decir{" "}
            <strong>
              {getCurrencySymbol(multiStepForm.currency)}{" "}
              {multiStepForm.amount && multiStepForm.guaranteeMonth 
                ? (parseFloat(multiStepForm.amount) * (multiStepForm.guaranteeMonth === 'one' ? 1 : 2)).toFixed(2)
                : empty}
            </strong>, 
            en calidad de garantía. Dicha suma será devuelta al finalizar el contrato, previo descuento de 
            cualquier daño o deuda pendiente que pudiera existir.
          </p>
        </section>
      )}

      {/* CLÁUSULA SEXTA (o siguiente) - GARANTES */}
      {multiStepForm.guarantors && (
        <section className="mb-6">
          <h2 className="font-bold mb-2">
            {multiStepForm.guarantee ? 'SEXTA' : 'QUINTA'}: GARANTES
          </h2>
          <p className="text-justify">
            Actúa(n) como garante(s) solidario(s) del cumplimiento de las obligaciones del presente contrato: 
            <strong> {multiStepForm.guarantorInfo || empty}</strong>, quien(es) se obliga(n) solidariamente 
            con <strong>EL ARRENDATARIO</strong> al cumplimiento de todas las obligaciones establecidas en el 
            presente contrato, especialmente el pago puntual de la renta mensual.
          </p>
        </section>
      )}

      {/* OBLIGACIONES DEL ARRENDATARIO */}
      <section className="mb-6">
        <h2 className="font-bold mb-2">
          {(() => {
            let clauseNum = 5;
            if (multiStepForm.guarantee) clauseNum++;
            if (multiStepForm.guarantors) clauseNum++;
            const romans = ['QUINTA', 'SEXTA', 'SÉPTIMA', 'OCTAVA'];
            return romans[clauseNum - 5] || `CLÁUSULA ${clauseNum}`;
          })()}: OBLIGACIONES DEL ARRENDATARIO
        </h2>
        <p className="text-justify mb-2">
          <strong>EL ARRENDATARIO</strong> se obliga a:
        </p>
        <div className="pl-6 space-y-2">
          <p className="text-justify">
            a) Utilizar el inmueble exclusivamente para fines de vivienda, sin cambiar su destino.
          </p>
          <p className="text-justify">
            b) Mantener el inmueble en buen estado de conservación y limpieza.
          </p>
          <p className="text-justify">
            c) Realizar las reparaciones menores que se requieran por el uso normal del inmueble.
          </p>
          <p className="text-justify">
            d) Pagar puntualmente la renta mensual en la fecha acordada.
          </p>
          <p className="text-justify">
            e) No subarrendar total o parcialmente el inmueble sin autorización expresa y por escrito de <strong>EL ARRENDADOR</strong>.
          </p>
          {!multiStepForm.canLiveWithPets && (
            <p className="text-justify">
              f) <strong>NO está permitido</strong> mantener animales domésticos (mascotas) dentro del inmueble.
            </p>
          )}
          {multiStepForm.canLiveWithPets && (
            <p className="text-justify">
              f) Se permite la tenencia de mascotas, quedando <strong>EL ARRENDATARIO</strong> responsable 
              de cualquier daño que estas puedan ocasionar al inmueble.
            </p>
          )}
        </div>
      </section>

      {/* OBLIGACIONES DEL ARRENDADOR */}
      <section className="mb-6">
        <h2 className="font-bold mb-2">
          {(() => {
            let clauseNum = 6;
            if (multiStepForm.guarantee) clauseNum++;
            if (multiStepForm.guarantors) clauseNum++;
            const romans = ['SEXTA', 'SÉPTIMA', 'OCTAVA', 'NOVENA'];
            return romans[clauseNum - 6] || `CLÁUSULA ${clauseNum}`;
          })()}: OBLIGACIONES DEL ARRENDADOR
        </h2>
        <p className="text-justify mb-2">
          <strong>EL ARRENDADOR</strong> se obliga a:
        </p>
        <div className="pl-6 space-y-2">
          <p className="text-justify">
            a) Entregar el inmueble en las condiciones pactadas y en buen estado de conservación.
          </p>
          <p className="text-justify">
            b) Realizar las reparaciones mayores necesarias para mantener el inmueble en condiciones de habitabilidad.
          </p>
          <p className="text-justify">
            c) Respetar el uso pacífico del inmueble por parte de <strong>EL ARRENDATARIO</strong>.
          </p>
          <p className="text-justify">
            d) No realizar cambios en las condiciones del contrato durante su vigencia, salvo acuerdo mutuo.
          </p>
        </div>
      </section>

      {/* PENALIDADES */}
      <section className="mb-6">
        <h2 className="font-bold mb-2">
          {(() => {
            let clauseNum = 7;
            if (multiStepForm.guarantee) clauseNum++;
            if (multiStepForm.guarantors) clauseNum++;
            const romans = ['SÉPTIMA', 'OCTAVA', 'NOVENA', 'DÉCIMA'];
            return romans[clauseNum - 7] || `CLÁUSULA ${clauseNum}`;
          })()}: PENALIDADES Y RESOLUCIÓN
        </h2>
        <p className="text-justify">
          El incumplimiento de cualquiera de las cláusulas del presente contrato facultará a la parte cumplida 
          a solicitar la resolución del mismo, con el pago de daños y perjuicios correspondientes. 
          El atraso en el pago de la renta por más de quince (15) días dará lugar a la resolución automática 
          del contrato.
        </p>
      </section>

      {/* FIRMAS */}
      <section className="mt-12 mb-6">
        <p className="text-justify mb-8">
          En señal de conformidad, las partes suscriben el presente contrato en{" "}
          <strong>{multiStepForm.locationSignature || empty}</strong>, 
          a los {multiStepForm.dateSignature || empty}.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-16">
          <div className="text-center">
            <div className="border-t-2 border-black pt-2 mx-8">
              <p className="font-bold">EL ARRENDADOR</p>
              <p className="text-xs mt-1">{multiStepForm.fullNameTenant || 'Nombre completo'}</p>
              <p className="text-xs">DNI: {empty}</p>
            </div>
          </div>

          <div className="text-center">
            <div className="border-t-2 border-black pt-2 mx-8">
              <p className="font-bold">EL ARRENDATARIO</p>
              <p className="text-xs mt-1">{multiStepForm.fullNameCustomer || 'Nombre completo'}</p>
              <p className="text-xs">DNI: {empty}</p>
            </div>
          </div>
        </div>

        {multiStepForm.guarantors && multiStepForm.guarantorInfo && (
          <div className="text-center mt-12">
            <div className="border-t-2 border-black pt-2 mx-auto max-w-xs">
              <p className="font-bold">EL/LOS GARANTE(S)</p>
              <p className="text-xs mt-1">{multiStepForm.guarantorInfo}</p>
              <p className="text-xs">DNI: {empty}</p>
            </div>
          </div>
        )}
      </section>

      {/* NOTA PIE DE PÁGINA */}
      <div className="mt-12 pt-6 border-t border-gray-300 text-xs text-gray-600 text-center">
        <p>Este es un documento de vista previa. Complete todos los campos del formulario para generar el contrato final.</p>
      </div>
    </div>
  );
}

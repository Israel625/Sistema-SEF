import puppeteer from 'puppeteer';
import { ContratosService } from '../models/contratos/ContratosService';

export class PDFService {
  private contratosService = new ContratosService();

  async gerarContratoPDF(contratoId: string): Promise<Buffer> {
    const contrato = await this.contratosService.findById(contratoId);
    if (!contrato) throw new Error('Contrato não encontrado');

    const html = this.gerarHTMLContrato(contrato);
    
    const browser = await puppeteer.launch({ headless: true });
    const page = await browser.newPage();
    
    await page.setContent(html, { waitUntil: 'networkidle0' });
    
    const pdf = await page.pdf({
      format: 'A4',
      printBackground: true,
      margin: { top: '20mm', bottom: '20mm', left: '15mm', right: '15mm' }
    });
    
    await browser.close();
    return Buffer.from(pdf);
  }

  private gerarHTMLContrato(contrato: any): string {
    const dataInicio = new Date(contrato.dataInicio).toLocaleDateString('pt-BR');
    const dataFim = new Date(contrato.dataFim).toLocaleDateString('pt-BR');
    
    return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .header { text-align: center; margin-bottom: 30px; }
        .title { font-size: 18px; font-weight: bold; margin-bottom: 20px; }
        .section { margin-bottom: 20px; }
        .bold { font-weight: bold; }
        .signature { margin-top: 50px; text-align: center; }
        .signature-line { border-top: 1px solid #000; width: 300px; margin: 0 auto; padding-top: 5px; }
      </style>
    </head>
    <body>
      <div class="header">
        <h1>CONTRATO DE CESSÃO DE USO DE ENDEREÇO FISCAL</h1>
        <p><span class="bold">Nº:</span> ${contrato.numeroContrato}</p>
      </div>

      <div class="section">
        <p><span class="bold">CONTRATANTE:</span></p>
        <p>${contrato.cliente.razaoSocial}</p>
        <p><span class="bold">CNPJ:</span> ${contrato.cliente.cnpj}</p>
      </div>

      <div class="section">
        <p><span class="bold">ENDEREÇO FISCAL:</span></p>
        <p>${contrato.endereco.logradouro}, ${contrato.endereco.numero}</p>
        <p>${contrato.endereco.bairro} - ${contrato.endereco.cidade}/${contrato.endereco.uf}</p>
        <p><span class="bold">CEP:</span> ${contrato.endereco.cep}</p>
      </div>

      <div class="section">
        <p><span class="bold">VIGÊNCIA:</span> ${dataInicio} a ${dataFim}</p>
        <p><span class="bold">VALOR MENSAL:</span> R$ ${contrato.valorMensal}</p>
        <p><span class="bold">PLANO:</span> ${contrato.plano}</p>
      </div>

      <div class="section">
        <p><span class="bold">CLÁUSULA 1ª - DO OBJETO:</span></p>
        <p>O presente contrato tem por objeto a cessão de uso do endereço fiscal acima descrito para fins de registro empresarial e correspondência comercial.</p>
      </div>

      <div class="section">
        <p><span class="bold">CLÁUSULA 2ª - DAS OBRIGAÇÕES:</span></p>
        <p>O CONTRATANTE compromete-se a utilizar o endereço exclusivamente para fins legais e comerciais lícitos.</p>
      </div>

      <div class="signature">
        <p>Data: ${new Date().toLocaleDateString('pt-BR')}</p>
        <br><br>
        <div class="signature-line">
          <p>Assinatura Digital</p>
        </div>
      </div>
    </body>
    </html>
    `;
  }

  async gerarComprovantePDF(contratoId: string): Promise<Buffer> {
    const contrato = await this.contratosService.findById(contratoId);
    if (!contrato) throw new Error('Contrato não encontrado');

    const html = this.gerarHTMLComprovante(contrato);
    
    const browser = await puppeteer.launch({ headless: true });
    const page = await browser.newPage();
    
    await page.setContent(html, { waitUntil: 'networkidle0' });
    
    const pdf = await page.pdf({
      format: 'A4',
      printBackground: true,
      margin: { top: '20mm', bottom: '20mm', left: '15mm', right: '15mm' }
    });
    
    await browser.close();
    return Buffer.from(pdf);
  }

  private gerarHTMLComprovante(contrato: any): string {
    return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .header { text-align: center; margin-bottom: 30px; }
        .title { font-size: 18px; font-weight: bold; margin-bottom: 20px; }
        .section { margin-bottom: 20px; }
        .bold { font-weight: bold; }
      </style>
    </head>
    <body>
      <div class="header">
        <h1>COMPROVANTE DE ENDEREÇO FISCAL</h1>
      </div>

      <div class="section">
        <p>Declaramos para os devidos fins que a empresa:</p>
        <p><span class="bold">${contrato.cliente.razaoSocial}</span></p>
        <p><span class="bold">CNPJ:</span> ${contrato.cliente.cnpj}</p>
      </div>

      <div class="section">
        <p>Possui endereço fiscal registrado em:</p>
        <p><span class="bold">${contrato.endereco.logradouro}, ${contrato.endereco.numero}</span></p>
        <p><span class="bold">${contrato.endereco.bairro} - ${contrato.endereco.cidade}/${contrato.endereco.uf}</span></p>
        <p><span class="bold">CEP:</span> ${contrato.endereco.cep}</p>
      </div>

      <div class="section">
        <p><span class="bold">Contrato:</span> ${contrato.numeroContrato}</p>
        <p><span class="bold">Vigência:</span> ${new Date(contrato.dataInicio).toLocaleDateString('pt-BR')} a ${new Date(contrato.dataFim).toLocaleDateString('pt-BR')}</p>
        <p><span class="bold">Status:</span> ${contrato.status}</p>
      </div>

      <div class="section">
        <p>Este documento é válido para fins de comprovação de endereço fiscal junto aos órgãos competentes.</p>
        <p><span class="bold">Data de emissão:</span> ${new Date().toLocaleDateString('pt-BR')}</p>
      </div>
    </body>
    </html>
    `;
  }
}
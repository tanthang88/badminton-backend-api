import { INestApplication } from '@nestjs/common';
import { DocumentBuilder, OpenAPIObject, SwaggerModule } from '@nestjs/swagger';
import { API_CONFIG } from '../constants';

function filterDocumentByVersion(
  document: OpenAPIObject,
  version: string,
): OpenAPIObject {
  const versionedPrefix = `/${API_CONFIG.PREFIX}/v${version}/`;

  return {
    ...document,
    paths: Object.fromEntries(
      Object.entries(document.paths).filter(([path]) =>
        path.startsWith(versionedPrefix),
      ),
    ),
  };
}

export function setupSwagger(app: INestApplication): void {
  for (const version of API_CONFIG.VERSIONS) {
    const swaggerConfig = new DocumentBuilder()
      .setTitle(`Badminton Booking API v${version}`)
      .setDescription('API for badminton booking polls, options, and votes.')
      .setVersion(version)
      .addBearerAuth(
        {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
          name: 'Authorization',
          description: 'Enter a valid Bearer token.',
          in: 'header',
        },
        'bearer',
      )
      .build();

    const document = SwaggerModule.createDocument(app, swaggerConfig);
    const versionedDocument = filterDocumentByVersion(document, version);
    const docsPath = `${API_CONFIG.PREFIX}/v${version}/${API_CONFIG.DOCS_PATH}`;

    SwaggerModule.setup(docsPath, app, versionedDocument, {
      swaggerOptions: {
        persistAuthorization: true,
      },
    });
  }
}

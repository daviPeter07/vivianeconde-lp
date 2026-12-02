import { mergeApplicationConfig, ApplicationConfig } from '@angular/core';
import { provideServerRendering, withRoutes } from '@angular/ssr';

import { appConfig } from './app.config';
import { serverRoutes } from './app.routes.server';
import { FonteCatalogo } from './features/loja/data/fonte-catalogo';
import { FonteCatalogoArquivo } from './features/loja/data/fonte-catalogo.server';

const serverConfig: ApplicationConfig = {
  providers: [
    provideServerRendering(withRoutes(serverRoutes)),
    { provide: FonteCatalogo, useClass: FonteCatalogoArquivo },
  ],
};

export const config = mergeApplicationConfig(appConfig, serverConfig);

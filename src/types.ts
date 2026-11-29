export type Subject='Língua Portuguesa'|'Ética e Conduta Pública'|'Raciocínio Lógico'|'Direito Constitucional'|'Direito Administrativo';
export type Question={id:string;subject:Subject;topic:string;difficulty:'Fácil'|'Médio'|'Difícil';type:'mcq'|'tf';prompt:string;options?:string[];answer:string;explanation:string;origin:'Autoral';source:string};

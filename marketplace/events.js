window.dataLayer=window.dataLayer||[];
function gtag(){window.dataLayer.push(arguments)}
gtag('js',new Date());
gtag('config','G-FLP0DLK81X');
document.addEventListener('click',event=>{
 const a=event.target.closest('a');
 if(!a)return;
 const target=new URL(a.href);
 const type=target.hostname==='voice.baydot.net'?'voice_demo_click':
  target.hostname==='github.com'?'source_code_click':
  target.pathname==='/contact/'?'project_enquiry_click':
  target.pathname.startsWith('/case-studies/')?'case_study_click':null;
 if(type)gtag('event',type,{project:target.searchParams.get('project')||a.closest('article')?.querySelector('.tile')?.pathname||location.pathname});
});

export interface Project{name:string;description:string;tags:string[];owner:string;repo:string}
export const PROJECTS:Project[]=[
{name:'CivicBin AI',description:'AI waste-classification project: a YOLO11n model trained on 42 classes. The repository also describes an evidence-led workflow for reviewing possible waste-disposal incidents in authorized video, preparing material for a human reviewer rather than identifying people or making enforcement decisions.',tags:['YOLO11n','Computer vision'],owner:'prabhtheone',repo:'CivicBin-AI'},
{name:'Crop AI',description:'A two-stage TensorFlow/Keras image-classification project. It identifies an image as Banana, Guava, Maize, Rice or Wheat and, for Guava, grades quality as A, B, C or Reject. Quality grading is currently available for Guava only.',tags:['TensorFlow','Keras'],owner:'prabhtheone',repo:'Crop-AI'},
{name:'SecureHTTPScope',description:'Passive analysis of PCAP/PCAPNG files and authorized local captures to assess observable HTTPS/TLS security posture and flag statistically unusual traffic with machine learning. It does not decrypt HTTPS payloads or perform active attacks.',tags:['TLS','PCAP','Isolation Forest'],owner:'prabhtheone',repo:'httpscope'},
{name:'Banking System',description:'A terminal-based banking simulation in C for practising structs, input validation, file I/O and splitting a program into functions. Educational use only: PINs are stored in plaintext in local binary files.',tags:['C','File I/O'],owner:'prabhtheone',repo:'banking-system'},
{name:'FirstPR-AI',description:'A beginner-friendly AI mentor that helps new contributors understand issues, explore codebases, plan tests and prepare pull requests. Hosted app at firstpr-ai.vercel.app.',tags:['Python','Gradio','Ollama'],owner:'prabhtheone',repo:'FirstPR-AI'},
{name:'OmniRoute',description:'My merged contributions to the upstream OmniRoute project, which I did not create:',tags:['Open source','Merged PRs'],owner:'prabhtheone',repo:'OmniRoute'}]
export const OMNIROUTE_PR_BASE='https://github.com/cheaper-inference/OmniRoute/pull/'
export const OMNIROUTE_PRS=[
{number:14812,title:'fix(cli): prevent serve crash when port is free on macOS'},
{number:14117,title:'Fix/14003 kimi coding k28 vision'},
{number:13992,title:'fix(windows): hide supervised server console'},
{number:20210,title:'fix(cursor): preserve standard speed for Grok 4.7 effort aliases'}]

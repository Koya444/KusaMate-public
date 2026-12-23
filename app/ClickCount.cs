// Windows x64. Build with the .NET Framework compiler using /target:winexe /platform:x64 /win32icon:icon.ico.
using System;
using System.Windows.Forms;
using System.Runtime.InteropServices;
using System.Threading;
using System.Reflection;
[assembly:AssemblyTitle("草物語（左クリックの回数だけを数える部品）")]
[assembly:AssemblyProduct("草物語")]
[assembly:AssemblyCompany("Koya444")]
[assembly:AssemblyCopyright("© 2026 Koya444")]
[assembly:AssemblyVersion("1.0.0.0")]
sealed class ClickCount : NativeWindow {
 [StructLayout(LayoutKind.Sequential)] struct Device { public ushort page, usage; public uint flags; public IntPtr target; }
 [DllImport("user32.dll",SetLastError=true)] static extern bool RegisterRawInputDevices(Device[] devices,uint count,uint size);
 [DllImport("user32.dll")] static extern uint GetRawInputData(IntPtr h,uint cmd,IntPtr data,ref uint size,uint header);
 const int Header=24;
 readonly IntPtr buf=Marshal.AllocHGlobal(128);
 int clicks;
 readonly System.Windows.Forms.Timer flush = new System.Windows.Forms.Timer();
 public ClickCount(){
  CreateHandle(new CreateParams{Parent=new IntPtr(-3)});
  var dev=new Device{page=1,usage=2,flags=0x100,target=Handle};
  if(!RegisterRawInputDevices(new[]{dev},1,(uint)Marshal.SizeOf(dev)))throw new System.ComponentModel.Win32Exception();
  flush.Interval=40;
  flush.Tick+=delegate{if(clicks>0){try{Console.WriteLine(clicks);clicks=0;}catch{Application.ExitThread();}}};
  flush.Start();
  Console.WriteLine("READY");
  // Pipe closes on pause or if the Electron parent exits.
  new Thread(delegate(){try{while(Console.ReadLine()!=null){}}finally{Environment.Exit(0);}}){IsBackground=true}.Start();
 }
 protected override void WndProc(ref Message m){
  if(m.Msg==0xff){
   uint size=128;
   uint n=GetRawInputData(m.LParam,0x10000003,buf,ref size,Header);
   if(n<=128 && n>=Header+8 && Marshal.ReadInt32(buf)==0 && (Marshal.ReadInt16(buf,Header+4)&1)!=0) clicks++;
  }
  base.WndProc(ref m);
 }
 [STAThread] static int Main(){
  try{var window=new ClickCount();Application.Run();GC.KeepAlive(window);return 0;}
  catch{ return 1; }
 }
}

import os
import shutil
from pathlib import Path

upload_dir = Path(os.environ["PORTFOLIO_UPLOAD_DIR"])
private_dir = Path(".private-local")
# id -> (source, kind)
items={
 "ibm-ai-fundamentals":("IBMDesign20260630-32-2k4gjl.pdf","pdf"),
 "ericsson-21c":("1795299851445_21st-century-technologies_-_Copy.png","img"),
 "nptel-data-analytics":("NOC26CS86S55650007104274626.pdf","pdf"),
 "nptel-microsensors":("microsensor_and_nanosensor.pdf","pdf"),
 "letsupgrade-python":("1795299274461_WhatsApp_Image_2026-07-03_at_20_51_42_2.jpeg","img"),
 "letsupgrade-cpp":("1795299266507_WhatsApp_Image_2026-07-03_at_20_51_42_1.jpeg","img"),
 "letsupgrade-sql":("1795299304548_WhatsApp_Image_2026-07-03_at_23_48_24_1.jpeg","img"),
 "coursera-aws-s3":("1795299284948_WhatsApp_Image_2026-07-03_at_20_51_42.jpeg","img"),
 "udemy-data-analysis":("1795299324439_WhatsApp_Image_2026-07-03_at_23_48_25_2.jpeg","img"),
 "productspace-analytics":("1795299309778_WhatsApp_Image_2026-07-03_at_23_48_23.jpeg","img"),
 "isro-bah-2025":("1795299338880_WhatsApp_Image_2026-07-03_at_23_54_06.jpeg","img"),
 "samsung-sft-2026":("1795299251002_WhatsApp_Image_2026-07-01_at_10_10_10.jpeg","img"),
 "techfest-iitb":("Certificate_Anuj_Singh.pdf","pdf"),
 "aincat-2026":("nc_ai_ncat_participation_may_2026.pdf","pdf"),
 "campuscrew-100k":("3ca9e1ee-355b-4274-adbf-5de8bd9cac37.pdf","pdf"),
}
originals_dir = private_dir / "certificates" / "originals"
originals_dir.mkdir(parents=True, exist_ok=True)
for certificate_id, (filename, _) in items.items():
    source = upload_dir / filename
    destination = originals_dir / f"{certificate_id}{source.suffix.lower()}"
    shutil.copy2(source, destination)

resume_source = upload_dir / "Anuj_Singh_Resume_2.pdf"
resume_destination = private_dir / "docs" / "Anuj_Singh_Resume.pdf"
resume_destination.parent.mkdir(parents=True, exist_ok=True)
shutil.copy2(resume_source, resume_destination)

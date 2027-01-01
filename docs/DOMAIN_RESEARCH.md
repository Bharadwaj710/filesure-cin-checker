# Evidence and limits

High confidence historical specification. [Government ASI manual 2015–16 §3.3.3 p. 22](https://delhiplanning.delhi.gov.in/sites/default/files/Planning/asi_instruction_manual_2015-16.pdf#page=24) defines the 21-character CIN and ownership table. [RBI Innovation Hub registration identifier table](https://development.docs.rbihub.in/pratirupa/reference/terms-of-use) corroborates character classes for its service. ASCII enforcement is proposed.

| Positions | Field | Rule |
|---|---|---|
| 1 | Listing | L listed, U unlisted |
| 2–6 | Industry | Five digits. ASI cites NIC-2004. Universal edition and individual allocations unverified. |
| 7–8 | Geography | Two letters |
| 9–12 | Incorporation | Four calendar year digits |
| 13–15 | Ownership | Three letters |
| 16–21 | ROC registration | Six digits including leading zeros. No verified checksum or allocation range. |

## Ownership

Verified historical definitions from ASI. Current issuance and combinations remain open.

| Codes | Meaning in order |
|---|---|
| PLC / PTC | Indian non-government public / private limited |
| GOI / SGC | Union / state government company |
| FLC / FTC | Public / private limited foreign company incorporated in India |
| GAP / GAT | Guarantee and association public / private |
| ULL / ULT | Unlimited liability public / private |
| NPL | Section 25 company, historical terminology |
| OPC | One Person Company, separately corroborated |

ASI outweighs the reported secondary financial leasing interpretation of FLC. OPC has high confidence from [Gazette p. 48, U70200MH2024OPC436896](https://egazette.gov.in/WriteReadData/2026/269685.pdf#page=48) and [MCA INC-5 p. 4](https://www.mca.gov.in/MCA21/dca/help/instructionkit/NCA/Form_INC-5_help.pdf#page=4).

## Geography

Proposed medium-confidence labels for tokens observed in the [MCA signatory list, CIN column](https://www.mca.gov.in/LLP/dca/EES_Companies_List/DIRLIST13_02400000_02700000.pdf#page=38). MH explicitly confirmed by ASI. Other labels are interpretations pending an official crosswalk.

| Code | Label | Code | Label |
|---|---|---|---|
| AP | Andhra Pradesh | AS | Assam |
| CH | Chandigarh | DL | Delhi |
| GA | Goa | GJ | Gujarat |
| HR | Haryana | JH | Jharkhand |
| KA | Karnataka | KL | Kerala |
| MH | Maharashtra | MP | Madhya Pradesh |
| PB | Punjab | PY | Puducherry |
| RJ | Rajasthan | TN | Tamil Nadu |
| UP | Uttar Pradesh | WB | West Bengal |

Additional government records support these labels at medium confidence. Each identifier locates the relevant entry.

- Andaman and Nicobar Islands — U63022AN1984PTC000013 [record](https://www.mca.gov.in/LLP/dca/Defaulters_List/CompanyListA_F.pdf#page=112)
- Mizoram — U45201MZ1990PTC003417 [record](https://www.mca.gov.in/LLP/dca/EES_Companies_List/CompanyListM_R.pdf#page=110)
- Meghalaya — U74999ML2020SGC013727 [record](https://meghalaya.gov.in/meghalaya/sites/default/files/press_release/Press_Release_MEIDP.pdf#page=1)
- Manipur — U55209MN2016SGC013482 [record](https://manipurtourism.gov.in/wp-content/uploads/2026/09/Notice-inviting-tender-and-request-for-proposal-for-Water-Amusement-Park-Thenguchingjin.pdf#page=1)
- Nagaland — U75112NL1970SGC001312 [record](https://nidc.nagaland.gov.in/contact-us/)
- Tripura — U40101TR2004SGC007434 [record](https://tripura.gov.in/sites/default/files/Notification_82.pdf#page=1)
- Arunachal Pradesh — U01122AR1996PTC004872 [record](https://www.mca.gov.in/LLP/dca/EES_Companies_List/CompanyListA_F.pdf#page=147)
- Himachal Pradesh — U45203HP1999SGC022670 [record](https://services.hp.gov.in/hpridc/welcome.html)
- Bihar — U80301BR2010SGC015859 [record](https://bseidc.bihar.gov.in/)
- Lakshadweep — U92490LD2018GOI024313 [record](https://cdn.s3waas.gov.in/s358238e9ae2dd305d79c2ebc8c1883422/uploads/2022/05/2022052391.pdf#page=1)

- CT Chhattisgarh [CGMSC U85110CT2010SGC022089](https://cgmsc.gov.in/AboutCGMSC) and UR Uttarakhand [DPIIT p. 153 U74999UR2021FTC012420](https://www.dpiit.gov.in/static/uploads/2025/07/f3bbc50c841d5f4f824d38b709f93ec0.pdf#page=153). CG and UT unresolved.
- OR Odisha appears in the signatory list at U01407OR2008PTC010482. OD appears in a [project report p. 15 U29292OD2012PTC051299](https://investodisha.gov.in/goswift/Enclosure/3057820260504100650FeasibilityReport.pdf#page=15). Low confidence for OD pending MCA confirmation.
- TG Telangana, high confidence [MCA AP-to-TG list p. 1](https://www.mca.gov.in/Ministry/pdf/AP_to_TG.pdf#page=1). U45200TG1934PLC000081 illustrates why a state formation cutoff fails. TS unresolved.
- Historical DN Dadra and Nagar Haveli and DD Daman and Diu. Preserve both and flag merger ambiguity. DN also appears with year 2022. [WRPC p. 36 U40101DN2022GOI005707](https://www.wrpc.gov.in/allfile/300120251511403761sum1.pdf#page=36) · [Government record p. 1 U65923DD1992SGC001221](https://cdnbbsr.s3waas.gov.in/s371e09b16e21f7b6919bbfc43f6a5b2f0/uploads/2023/10/202310101415413411.pdf#page=1)
- JK Jammu and Kashmir historical [MCA p. 113 U51497JK2006PTC002705](https://www.mca.gov.in/LLP/dca/Defaulters_List/DIRLIST11_02050000_02200000.pdf#page=113). Ladakh (LA candidate) and Sikkim (SK candidate) unconfirmed. LD has Lakshadweep evidence above.
- PN and TZ observed in the signatory list at U01403PN2008PTC133278 and U80301TZ2003PTC010434. Labels unresolved.

[MCA INC-22 p. 15](https://www.mca.gov.in/content/dam/mca-aem-forms/instructionkits/Instruction%20Kit_INC-22.pdf#page=15) confirms reassignment on ROC or state changes. Listing and classification may change. Exact conversion and listing reissue rules remain open. Published examples establish usage only.

## LLPIN

High confidence canonical display. [MCA 2009 LLP list p. 1](https://www.mca.gov.in/Ministry/pdf/List%20of%20LLPs-2009.pdf#page=1) shows AAA-0001 and AAA-0002 with separate dates. RBIH specifies letters 1–3, hyphen 4, digits 5–8. MCA acceptance without hyphen unverified. No documented decoding of state, year, listing or company class.

[MCA Form 3 FAQ, partner fields](https://mca.gov.in/content/mca/global/en/help-faq/faqs/e-filing2/revised-filing-steps-faqs-of-form-3-llp.html) and [MCA registration guide p. 19](https://www.mca.gov.in/content/dam/mca/pdf/mca-services/2.%20Guide%20on%20User%20Registration%20Flow.pdf#page=19) distinguish CIN, LLPIN, foreign LLP identification number (FLLPIN) and foreign company registration number (FCRN). Distinction confirmed, exclusion grammar unresolved.

## Access limits

### FS-05 evidence

- High confidence. The [indexed MCA metadata, p. 1 CIN row](https://www.mcacdm.nic.in/docs/metadata.pdf#page=1) corroborates all six positions and L/U. The direct PDF remained inaccessible.
- Owner-supplied evidence. [Rajya Sabha Question 227, 2 December 2025](https://sansad.in/getFile/annex/269/AU227_NHT9gI.pdf?source=pqars) reportedly states that the Companies Act, 2013 does not apply in Sikkim. Direct retrieval failed. SK remains unresolved.
- Secondary records supplied by the owner. [FileSure U78100JK2024PTC015578](https://www.filesure.in/company/ladakh-placements-private-limited/U78100JK2024PTC015578) associates JK with a Ladakh company. Retain the historical JK label with a warning. [IndiaCos U01100LH2022PTC011304](https://indiacos.com/company/siachen-naturals-private-limited-u01100lh2022ptc011304) suggests LH for Ladakh. No official corroboration found in the brief search. LH and LA remain unresolved.
- [CompanyDetails U72501PY2020FTC008546](https://www.companydetails.in/company/namlatech-india-private-limited) is supplied secondary corroboration for PY, already observed in the MCA list. These supplied records were not independently verified.

The [reference dictionaries](../src/domain/reference.ts) recognize 35 geographic labels and 12 classifications for this checker. Recognition includes observed and historical usage. The evidence above distinguishes confirmed definitions from provisional interpretations.

FS-03 review. The [Delhi government ASI copy §3.3.3](https://des.delhi.gov.in/sites/default/files/DES/generic_multiple_files/asi_instruction_manual_1.pdf#page=24) independently confirms the FLC wording. The owner's review of [MCA April–June 2024 Table 13](https://www.mca.gov.in/bin/dms/getdocument?mds=ufb472J7Xw4%252BNuStNOdCTQ%253D%253D&type=open#page=21) reports general abbreviations CG, OD, UK and TS. Direct access to that report and [MCA metadata p. 1](https://www.mcacdm.nic.in/docs/metadata.pdf#page=1) failed. General abbreviations alone cannot establish CIN usage.

Retain observed CT, UR, OR and TG. Leave SK, LA, CG, UT, UK, OD, TS and DH unresolved. OD has the weaker filing evidence above. DH lacks confirmed CIN evidence here. PN and TZ remain observed with unresolved labels. Historical DN, DD and JK retain their documented labels and a warning.

Direct retrieval failed for [metadata](https://www.mcacdm.nic.in/docs/metadata.pdf), [master details](https://www.mcacdm.nic.in/company-master-details), [Find CIN](https://mca.gov.in/content/mca/global/en/mca/fo-llp-services/findCinFinalSingleCom.html) and the supplied www Form 3 FAQ. The non-www FAQ yielded indexed text only. [MoSPI 2023–24](https://mospi.gov.in/sites/default/files/asi_results/Instruction-Manual-2023-24.pdf) returned an archive page. Evidence includes indexed extracts. Recheck before treating mappings as current.

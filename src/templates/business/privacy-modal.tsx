import React from "react";

import { ListItem, OrderedList, UnorderedList } from "@chakra-ui/react";

import {
  Button,
  Heading,
  Modal,
  ModalBody,
  ModalCloseButton,
  ModalContent,
  ModalFooter,
  ModalHeader,
  ModalOverlay,
} from "@components";
import { useDisclosure } from "@hooks";

const PrivacyModal: React.FC = () => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  return (
    <>
      <Button
        onClick={onOpen}
        colorScheme="unset"
        variant={"link"}
        color="brand.900"
        textDecoration={"underline"}
      >
        Privacy Policy
      </Button>
      <Modal size="4xl" isOpen={isOpen} onClose={onClose}>
        <ModalOverlay>
          <ModalContent>
            <ModalCloseButton />
            <ModalHeader>Privacy Policy</ModalHeader>
            <ModalBody className="space-y-8">
              <div className="space-y-2">
                <p>
                  This policy, sets out how Finecore Technology Limited
                  (Finecore) may collect personal data from you, when we may
                  collect person data from you, the type of personal data and/or
                  sensitive personal data we may collect from you or that you
                  provide to us, and how such data may be controlled and/or
                  processed once you use or access features on Finecore&apos;s
                  website.
                </p>
                <p>
                  This Policy applies to all forms of systems, operations and
                  processes within Finecore&apos;s environment that involve the
                  collection, storage, use, transmission, and disposal of
                  Personal Data. This policy also sets out your rights and our
                  obligations in relation to collecting, controlling and
                  processing such personal data.
                </p>

                <p>
                  Our main objective is for you to have absolute trust and
                  confidence in us when we collect, control and process your
                  personal data.
                </p>
                <p>
                  Third party data processors are obliged to comply with this
                  policy when processing personal data on our behalf. Any breach
                  of this policy by that third party may result in disciplinary
                  action being taken against them.
                </p>
                <p>
                  Failure to comply with the data protection rules and guiding
                  principles set out in the Nigeria Data Protection Act, (NDPA)
                  and the General Application and Implementation Directive 2025,
                  as well as those set out in this Policy is a material
                  violation and may result in disciplinary action as required,
                  including suspension or termination of employment or business
                  relationship.
                </p>
              </div>

              <div className="space-y-2">
                <Heading as={"h4"} fontSize="lg">1. Who we are</Heading>
                <p>
                  We are Finecore Technology Limited (“we/our/us”). We are a
                  company duly registered in Nigeria with Registration number-
                  7749508.
                </p>

                <p>
                  For the purpose of the Nigeria Data Protection Act 2023 (“the
                  Act”), and the General Application and Implementation
                  Directive 2025, we are a data controller and data processor of
                  major importance and sensitive personal data provided by you
                  to us through our website.
                </p>
              </div>

              <div className="space-y-2">
                <Heading as={"h4"} fontSize="lg">2. Our Mission</Heading>
                <p>
                  At Finecore Technology Limited, we are as committed to
                  protecting your personal data as we are to servicing and
                  supporting our clients technical needs. It is a top priority
                  for us to build a relationship of trust with you as a user of
                  our website, it&apos;s content or our services. We take
                  tangible steps to keep your data private and confidential.
                  These steps include:
                </p>

                <UnorderedList
                  styleType="lower-roman"
                  mx={"12"}
                  spacing={2}
                >
                  <ListItem>
                    Being completely transparent about how, when and why your
                    personal data is controlled and processed by us.
                  </ListItem>
                  <ListItem>
                    Allowing you control over the personal data we collect from
                    you and how we process that personal data
                  </ListItem>
                  <ListItem>
                    If you do choose to allow us to process your personal data,
                    we will make as clear as possible the specific reasons why
                    and how that data may be collected, used and transferred.
                  </ListItem>
                </UnorderedList>
              </div>

              <div className="space-y-2">
                <Heading as="h4" fontSize="lg">
                  3. What is Personal Data?
                </Heading>
                <p>
                  Personal data is information relating to an “identified”
                  person or an “identifiable natural person”. An “identifiable
                  natural person” is one who can be identified, directly or
                  indirectly, in particular reference to an identifier such as a
                  name, an identification number, location data, online
                  identifier or to one or more factors specific to the physical,
                  physiological, genetic, mental, economic, cultural or social
                  identity of that person.
                </p>

                <p>
                  Sensitive personal data includes, but is not limited to,
                  personal data which reveals racial or ethnic origin.
                </p>

                <p>
                  Further detail as to the specific types of personal data and
                  sensitive personal data we may control and process is set out
                  at paragraph 5, below.
                </p>
              </div>
              <div className="space-y-2">
                <Heading as="h4" fontSize={"lg"}>
                  4. Personal data we may control and process
                </Heading>
                <p>
                  We may collect and process various types of personal data,
                  non-sensitive personal data and other information from you
                  when you use our website and its content, and when you
                  correspond with us by phone, email or otherwise. The type of
                  data collected, and the manner in which such data is
                  collected, will vary depending on how you use our website and
                  whether or not you have consented for us to collect certain
                  types of data from you.
                </p>

                <p>
                  By using our website, and/or using our products or services in
                  conjunction with our website, you are agreeing for us to
                  collect and process the personal data provided as part of that
                  process, for the purposes made clear to you at that time.
                </p>
              </div>
              <div className="space-y-2">
                <Heading as={"h4"} fontSize={"lg"}>
                  5. How we collect personal data
                </Heading>
                <p>
                  Personal data may be collected by us actively and passively.
                  The specific types of personal data we may collect from you,
                  and the manner in which such data may be collected, includes:
                </p>
              </div>

              <UnorderedList styleType="lower-roman" mx={"12"} spacing={2}>
                <ListItem className="space-y-2">
                  <p>
                    <span className="font-bold">Necessary Data.</span>{" "}
                    This is data we must collect in order to activate, and
                    provide you with access to, content found on our website, as
                    well as to enable you to access and use that content across
                    multiple devices, to enable you to delete personal data when
                    you wish, and/or for us to deliver content or services that
                    you request through the website. We may also use Necessary
                    Data for the purpose of providing you with information about
                    similar products and services we provide.
                  </p>
                  <p>
                    Necessary Data includes, but is not limited to, your name,
                    date of birth, physical address, email address and company
                    data.
                  </p>

                  <p>
                    Necessary data will be collected by us when you fill in and
                    submit the relevant form through the website which contains
                    that data.
                  </p>
                </ListItem>
                <ListItem className="space-y-2">
                  <p>
                    <span className="font-bold">Optional Data.</span>{" "}
                    This data includes information which is not necessary for us
                    to collect but which you actively choose to provide to us
                    (“Optional Data”).
                  </p>

                  <p>
                    Optional Data includes, but is not limited to your reasons
                    for using the website or company information. We may also
                    use Optional Data for the purpose of analysing your
                    requirements as a consumer and providing you with
                    information about other products and services we provide
                    which may be of interest to you.
                  </p>

                  <p>
                    Optional Data will be collected by us when you submit a
                    request for content through forms throughout the website
                    which request that data.
                  </p>

                  <p>
                    You may be able to actively provide us, at any time in the
                    future, with additional Optional Data if you choose to do
                    so. We will collect and use that data in accordance with
                    these terms.
                  </p>
                </ListItem>
                <ListItem className="space-y-2">
                  <p>
                    <span className="font-bold">Website Data.</span>{" "}
                    This data is passively collected by us in the course of you
                    using and browsing the website.
                  </p>
                  <p>
                    Website Data includes, but is not limited to, your device’s
                    Internet Protocol (IP) address, web cookies, browser type
                    and version, the pages of our website you visit, the amount
                    of time spent on each page of our website, time zone
                    settings, the time and date of your visit and the operating
                    system or platform you use, information about your visit,
                    including the full Uniform Resource Locators (URL),
                    clickstream to, through and from our website (including date
                    and time), content you have viewed or searched for, page
                    response times, download errors, length of visits to certain
                    pages within the website, page interaction information (such
                    as scrolling, clicks, and mouse-overs), and methods used to
                    browse away from the page. Website Data is collected by us
                    when it is transmitted to us during or after your use of the
                    website. Such data may or may not be anonymised and will be
                    used as further described in paragraph 6 below.
                  </p>
                </ListItem>
              </UnorderedList>
              <div className="space-y-2">
                <Heading as={"h4"} fontSize={"lg"}>
                  6. How we use your personal data
                </Heading>
                <p>
                  We may use Necessary Data for the purpose of providing content
                  after you have requested it by filling in form, or for the
                  purpose of creating your personal user account in order for
                  you to gain full accessibility to the website and its content.
                  For instance, when requesting content on our website you
                  provide us with your phone number which will help our internal
                  teams respond to your requests.
                </p>
                <p>
                  We may use website data for the purpose of understanding how
                  our clients behave in order for us to develop or optimise:
                </p>
                <OrderedList type="A" mx={"12"} spacing={2}>
                  <ListItem>How the website works for you;</ListItem>
                  <ListItem>
                    The information and services provided to you through our
                    website; and
                  </ListItem>
                  <ListItem>
                    The effectiveness of our online advertising and branding.
                  </ListItem>
                </OrderedList>
                <p>
                  All personal data we collect and process is stored on our
                  secure servers in accordance with reasonable security
                  practices.
                </p>
                <p>
                  Where you have chosen (or where we have given you) a password
                  which enables you to access certain parts of our website, or
                  use our website in a particular way, you are responsible for
                  keeping this password confidential. We ask you not to share
                  this password with anyone and to change it if you suspect
                  someone has gained access to it.
                </p>
              </div>

              <div className="space-y-2">
                <Heading as={"h4"} fontSize={"lg"}>
                  7. Your rights and our obligations
                </Heading>
                <UnorderedList styleType="lower-roman" mx={"12"} spacing={2}>
                  <ListItem className="space-y-2">
                    <Heading as="h6" fontSize={"md"}>Consent</Heading>
                    <p>
                      We will generally process your personal data with your
                      express written consent, We may also process your personal
                      data in accordance with this Privacy Policy if permitted
                      under applicable Legislation For example, we may be able
                      to legally control and process your personal data without
                      your express consent for direct marketing purposes, if
                      doing so is in the public interest, where it is necessary
                      for performance of a contract, or if we must do so in
                      order to comply with a local or national law.
                    </p>
                    <p>
                      We may also process your personal data without your
                      express written consent if we have a legitimate interest
                      in doing so, for example, for some internal administrative
                      purposes, or for the purpose of ensuring electronic
                      information security.
                    </p>
                    <p>
                      If we are controlling and processing your personal data on
                      the sole basis of having your consent to do so, we must
                      gain separate consents from you in respect of each
                      distinct type of processing operation.
                    </p>
                    <p>
                      Where we are processing your personal data on the basis of
                      you having given us your consent to do so, you do have the
                      right to withdraw that consent at any time, but this will
                      not affect the lawfulness of processing prior to the
                      withdrawal of such consent. You can exercise your right to
                      withdraw consent to processing at any time by contacting
                      us via our official communication channels.
                    </p>
                  </ListItem>
                  <ListItem className="space-y-2">
                    <Heading as="h6" fontSize={"md"}>
                      Data Retention, Erasure and Rectification
                    </Heading>
                    <p>
                      The personal data we collect from you will be stored and
                      retained by us for the length of time that is necessary to
                      fulfil our services. We may also retain such data for a
                      reasonable period of time after our engagements have ended
                      to keep a record of our communications and how you have
                      used the website, or for any period of time as required by
                      applicable law.
                    </p>
                    <p>
                      You also benefit from the right to erasure (also known as
                      the ‘right to be forgotten’). This means that you have the
                      right to request us to erase personal data we hold about
                      you, and that we should erase such data without undue
                      delay, provided that you are able to demonstrate one of
                      the following to us:
                    </p>
                    <OrderedList
                      type="A"
                      listStyleType="A"
                      styleType="A"
                      mx={"12"}
                      spacing={2}
                    >
                      <ListItem>
                        That our processing of the personal data is no longer
                        necessary in relation to the purpose for which it was
                        collected;
                      </ListItem>
                      <ListItem>
                        That you withdraw your consent to the processing and
                        there is no other legal ground for us to continue to
                        process the data;
                      </ListItem>
                      <ListItem>
                        That you object to the processing and there are no
                        overriding legitimate grounds for processing;
                      </ListItem>
                      <ListItem>
                        That the personal data must be erased in order to comply
                        with a legal obligation; or
                      </ListItem>
                      <ListItem>
                        The personal data in question belongs to a child under
                        the age of 18 and no consent is given or authorised by
                        the holder of parental responsibility over the child.
                      </ListItem>
                    </OrderedList>
                    <p>
                      You also benefit from the right to rectify inaccurate
                      personal data we hold which relates to you (also known as
                      the “right to rectification”). This means that, taking
                      into account the subject of the processing, you shall have
                      the right to have incomplete personal data completed. You
                      can exercise your right to rectification by contacting us
                      via our official communication channels.
                    </p>
                  </ListItem>
                  <ListItem className="space-y-2">
                    <Heading as="h6" fontSize={"md"}>
                      Data Portability
                    </Heading>
                    <p>
                      You also have the right to receive the personal data
                      concerning you in a structured, commonly used and
                      machine-readable format. You have the right to transmit
                      such data to other data controllers without hindrance from
                      us where we are processing that data on the basis of
                      having your consent to do so, or where it is necessary for
                      the performance of a contract, and the processing is
                      carried out by automated means.
                    </p>
                  </ListItem>
                  <ListItem className="space-y-2">
                    <Heading as="h6" fontSize={"md"}>
                      Subject Access Requests
                    </Heading>
                    <p>
                      You as a data subject are entitled to make a formal
                      request for information we hold about you. We must provide
                      you with a copy of this information, the reasons it is
                      being processed and whether it will be given to any other
                      organisations or people provided that you make this
                      request in writing.
                    </p>
                  </ListItem>
                </UnorderedList>
              </div>
              <div className="space-y-2">
                <Heading as="h4" fontSize={"lg"}>
                  8. Children&apos;s privacy
                </Heading>
                <p>
                  The goods and services provided through our website are not
                  marketed to, and should not be used by, anybody under the age
                  of 18.
                </p>
                <p>
                  We do not knowingly collect personal data from children under
                  the age of 16. In the event that we discover that a child
                  under the age of 16 has provided us with personal data, we
                  will delete such data from our servers unless consent is given
                  or authorised by the holder of parental responsibility over
                  the child.
                </p>
              </div>
              <div className="space-y-2">
                <Heading as="h4" fontSize={"lg"}>
                  9. Sharing and transferring personal data
                </Heading>
                <p>
                  We use industry standard encryption for transmission of data
                  to our systems. Although we cannot guarantee the absolute
                  safety of transmission of data via the internet, we adhere to
                  industry standards to give your data the most appropriate
                  protection possible.
                </p>

                <UnorderedList styleType="lower-roman" mx={"12"} spacing={2}>
                  <ListItem className="space-y-2">
                    <Heading as="h6" fontSize={"md"}>
                      Sharing of Personal Data:
                    </Heading>
                    <p>
                      We may share personal data we hold with any member of our
                      group, which means our subsidiaries, our ultimate holding
                      company and its subsidiaries, as defined in section 1159
                      of the UK Companies Act 2006.
                    </p>
                    <p>
                      We may also disclose personal data we hold to third
                      parties, with your consent, or on the basis of an
                      otherwise lawful reason for doing so under the
                      Legislation. For example:
                    </p>
                    <OrderedList>
                      <ListItem>
                        In order to facilitate, provide and improve the products
                        and services we provide to you through our website;
                      </ListItem>
                      <ListItem>
                        In order to analyse the manner in which our services are
                        used by clients;
                      </ListItem>
                      <ListItem>
                        In the event that we sell or buy any business or assets,
                        in which case we may disclose personal data we hold to
                        the prospective seller or buyer of such business or
                        assets;
                      </ListItem>
                      <ListItem>
                        If we or substantially all of our assets are acquired by
                        a third party, in which case personal data we hold will
                        be one of the transferred assets; and
                      </ListItem>
                      <ListItem>
                        If we are under a duty to disclose or share your
                        personal data in order to comply with any legal
                        obligation, or in order to enforce or apply any contract
                        with the data subject or other agreements; or to protect
                        our rights, property, or safety of our employees,
                        customers, or others. This includes exchanging
                        information with other companies and organisations for
                        the purposes of fraud protection and credit risk
                        reduction.
                      </ListItem>
                    </OrderedList>
                  </ListItem>
                  <ListItem className="space-y-2">
                    <Heading as="h6" fontSize={"md"}>
                      Use of Third-Party Platforms:
                    </Heading>
                    <p>
                      Our Platforms use Google Analytics, a web analytics
                      service offered by Google Inc. Google Analytics will make
                      use of small pieces of data, known as cookies, which can
                      be used to track and analyse the manner in which you use
                      and operate our Platforms. Such data will be transferred
                      to, and stored on, a Microsoft azure server in the USA
                      operated by Microsoft Corporation Inc. Microsoft
                      Corporation Inc. may i) transfer this data to third
                      parties where required by law, or other third party
                      processors used by Google, Inc. You may prevent cookies
                      from being stored in relation to your visit to, and use
                      of, our Platforms but do please be aware that this may
                      negatively impact upon the way in which the Platforms
                      work.
                    </p>
                    <Heading as="h6" fontSize="sm">
                      Third Party Processors
                    </Heading>
                    <p>
                      We engage the services of third parties in verifying your
                      data pursuant to various laws in Nigeria, like the Money
                      Laundering (Prevention and Prohibition) Act 2022.
                    </p>
                  </ListItem>
                </UnorderedList>
              </div>
              <div className="space-y-2">
                <Heading as="h4" fontSize={"lg"}>
                  10. Changes to this policy
                </Heading>
                <p>
                  We reserve the right to change this policy at any time. Where
                  appropriate, we will notify you, as a data subject, of those
                  changes by email.
                </p>
                <p>
                  We recommend that you also regularly review this privacy
                  policy for any changes.
                </p>
                <p>
                  Concerns or complaints If you have any concerns or complaints
                  relating to this policy, its subject matter, or the manner in
                  which we collect, control and/or process your personal data,
                  please do let us know by sending an email to{" "}
                  <span className="font-bold text-brand-900">
                    humans@finecore.co.
                  </span>
                </p>
              </div>
            </ModalBody>
            <ModalFooter>
              <Button onClick={onClose} width="fit-content">Close</Button>
            </ModalFooter>
          </ModalContent>
        </ModalOverlay>
      </Modal>
    </>
  );
};

export default PrivacyModal;
